import { Student, Attendance } from '../types';
import { numberToArabicWords, formatCurrency, formatDate } from './numberConverter';
import { getUnpaidAttendance } from '../database/attendance';
import { getLastPaymentDate, getLastPaymentWithAmount, calculateStudentBalance } from '../database/payments';

export interface StudentReport {
  student: Student;
  attendance: Attendance[];
  total: number;
}

const TEACHER_NAME = 'عبد الله الكلكول';

export async function generateStudentReport(student: Student): Promise<string> {
  const attendance = await getUnpaidAttendance(student.id);
  const lastPayment = await getLastPaymentWithAmount(student.id);
  
  // حساب إجمالي الحضور غير المدفوعة
  const actualBalance = await calculateStudentBalance(student.id);
  
  // تضليل الاسم بخط عريض وواضح
  const highlightedName = `**${student.name}**`;
  
  let totalUnpaid = 0;
  let report = `تقرير حصص اللغة الإنجليزية - الطالب/ـة: ${highlightedName}\n`;
  report += `الصف: ${student.grade}\n`;
  report += `تاريخ التقرير: ${formatDate(new Date().toISOString().split('T')[0])}\n`;
  
  if (lastPayment) {
    report += `\n━━━━━━━━━━━━━━━━━\n`;
    report += `📌 آخر دفعة مستلمة:\n`;
    report += `   التاريخ: ${formatDate(lastPayment.date)}\n`;
    report += `   المبلغ: ${formatCurrency(lastPayment.amount)}\n`;
    report += `   (${numberToArabicWords(lastPayment.amount)} ليرة سورية)\n`;
    report += `━━━━━━━━━━━━━━━━━\n`;
  }
  
  report += `\nتفاصيل سجل الحضور:\n`;
  report += `═════════════════\n`;
  
  attendance.forEach((att) => {
    const statusText = att.status === 'present' ? 'حضور' : att.status === 'absent' ? 'غياب' : 'تم إلغاء الدرس من قبل المدرس';
    const price = att.status === 'present' ? att.price : 0;
    
    report += `${formatDate(att.date)}: ${statusText}`;
    if (att.note) {
      report += ` (${att.note})`;
    }
    report += ` - ${formatCurrency(price)}\n`;
    
    totalUnpaid += price;
  });
  
  report += `═════════════════\n`;
  
  // عرض إجمالي الحضور والمبلغ المتبقي بعد خصم الدفعات
  if (totalUnpaid !== actualBalance) {
    report += `\nإجمالي الحضور: ${formatCurrency(totalUnpaid)}\n`;
    const totalPayments = totalUnpaid - actualBalance;
    report += `إجمالي الدفعات: ${formatCurrency(totalPayments)}\n`;
    report += `━━━━━━━━━━━━━━━━━\n`;
  }
  
  report += `\nالمبلغ المستحق: ${formatCurrency(actualBalance)}\n`;
  report += `(${numberToArabicWords(actualBalance)} ليرة سورية لا غير)\n\n`;
  report += `المدرس: ${TEACHER_NAME}\n`;
  
  return report;
}

export async function generateGroupReport(groupName: string, students: Student[], groupPhone?: string | null): Promise<string> {
  let report = `تقرير حصص اللغة الإنجليزية - مجموعة ${groupName}\n`;
  report += `تاريخ التقرير: ${formatDate(new Date().toISOString().split('T')[0])}\n`;
  
  let lastGroupPaymentDate: string | null = null;
  let lastGroupPaymentAmount = 0;
  
  for (const student of students) {
    const payment = await getLastPaymentWithAmount(student.id);
    if (payment && (!lastGroupPaymentDate || payment.date > lastGroupPaymentDate)) {
      lastGroupPaymentDate = payment.date;
      lastGroupPaymentAmount = payment.amount;
    }
  }
  
  if (lastGroupPaymentDate) {
    report += `\n━━━━━━━━━━━━━━━━━\n`;
    report += `📌 آخر دفعة مستلمة من المجموعة:\n`;
    report += `   التاريخ: ${formatDate(lastGroupPaymentDate)}\n`;
    report += `   المبلغ: ${formatCurrency(lastGroupPaymentAmount)}\n`;
    report += `━━━━━━━━━━━━━━━━━\n`;
  }
  
  report += `\nتفاصيل سجل الحضور:\n`;
  report += `═════════════════\n\n`;
  
  let grandTotal = 0;
  
  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const attendance = await getUnpaidAttendance(student.id);
    const studentBalance = await calculateStudentBalance(student.id);
    let studentTotalUnpaid = 0;
    
    // تضليل اسم الطالب
    const highlightedName = `**${student.name}**`;
    report += `${i + 1}. الطالب/ـة: ${highlightedName}\n`;
    
    attendance.forEach((att) => {
      const statusText = att.status === 'present' ? 'حضور' : att.status === 'absent' ? 'غياب' : 'تم إلغاء الدرس من قبل المدرس';
      const price = att.status === 'present' ? att.price : 0;
      
      report += `   ${formatDate(att.date)}: ${statusText}`;
      if (att.note) {
        report += ` (${att.note})`;
      }
      report += ` - ${formatCurrency(price)}\n`;
      
      studentTotalUnpaid += price;
    });
    
    // عرض التفاصيل إذا كانت هناك دفعات جزئية
    if (studentTotalUnpaid !== studentBalance) {
      report += `\n   إجمالي الحضور: ${formatCurrency(studentTotalUnpaid)}\n`;
      const studentPayments = studentTotalUnpaid - studentBalance;
      report += `   إجمالي الدفعات: ${formatCurrency(studentPayments)}\n`;
    }
    
    report += `\n   المبلغ المستحق: ${formatCurrency(studentBalance)}\n`;
    report += `   (${numberToArabicWords(studentBalance)} ليرة سورية لا غير)\n\n`;
    
    grandTotal += studentBalance;
  }
  
  report += `═════════════════\n`;
  report += `\nإجمالي مستحقات المجموعة: ${formatCurrency(grandTotal)}\n`;
  report += `(${numberToArabicWords(grandTotal)} ليرة سورية لا غير)\n\n`;
  report += `المدرس: ${TEACHER_NAME}\n`;
  
  return report;
}
