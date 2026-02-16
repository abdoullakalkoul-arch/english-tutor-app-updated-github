export interface PhoneValidation {
  isValid: boolean;
  error?: string;
  formattedNumber?: string;
}

const PHONE_RULES: Record<string, { digits: number; name: string }> = {
  '+963': { digits: 9, name: 'سوريا' },      // 9xx xxx xxx
  '+965': { digits: 8, name: 'الكويت' },     // xxxx xxxx
  '+966': { digits: 9, name: 'السعودية' },   // 5x xxx xxxx
  '+974': { digits: 8, name: 'قطر' },        // xxxx xxxx
  '+973': { digits: 8, name: 'البحرين' },    // xxxx xxxx
  '+971': { digits: 9, name: 'الإمارات' },   // 5x xxx xxxx
  '+968': { digits: 8, name: 'عمان' },       // xxxx xxxx
};

export const validatePhoneNumber = (
  phoneNumber: string,
  dialCode: string
): PhoneValidation => {
  // إزالة المسافات والرموز
  let cleaned = phoneNumber.replace(/[^\d]/g, '');
  
  // حذف الصفر من البداية تلقائياً
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  
  // التحقق من القواعد حسب الدولة
  const rule = PHONE_RULES[dialCode];
  
  if (!rule) {
    return {
      isValid: true, // نسمح بأي رقم للدول غير المدرجة
      formattedNumber: cleaned
    };
  }
  
  if (cleaned.length === 0) {
    return {
      isValid: true, // رقم فارغ مقبول (اختياري)
      formattedNumber: ''
    };
  }
  
  if (cleaned.length !== rule.digits) {
    return {
      isValid: false,
      error: `رقم هاتف ${rule.name} يجب أن يتكون من ${rule.digits} خانات (بدون الصفر)\nأنت أدخلت ${cleaned.length} خانة`,
      formattedNumber: cleaned
    };
  }
  
  return {
    isValid: true,
    formattedNumber: cleaned
  };
};

export const formatPhoneForDisplay = (phone: string | null): string => {
  if (!phone) return '';
  return phone;
};
