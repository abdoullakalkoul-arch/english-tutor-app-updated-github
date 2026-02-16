import { Linking, Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';

export async function shareViaWhatsApp(phoneNumber: string, message: string): Promise<void> {
  try {
    const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `whatsapp://send?phone=${cleanPhone}&text=${encodedMessage}`;
    
    const canOpen = await Linking.canOpenURL(whatsappUrl);
    
    if (canOpen) {
      await Linking.openURL(whatsappUrl);
    } else {
      throw new Error('تطبيق واتساب غير متوفر على هذا الجهاز');
    }
  } catch (error) {
    console.error('Error sharing via WhatsApp:', error);
    throw error;
  }
}

export async function shareViaTelegram(phoneNumber: string, message: string): Promise<void> {
  try {
    const encodedMessage = encodeURIComponent(message);
    const telegramUrl = `tg://msg?text=${encodedMessage}`;
    
    const canOpen = await Linking.canOpenURL(telegramUrl);
    
    if (canOpen) {
      await Linking.openURL(telegramUrl);
    } else {
      throw new Error('تطبيق تيليجرام غير متوفر على هذا الجهاز');
    }
  } catch (error) {
    console.error('Error sharing via Telegram:', error);
    throw error;
  }
}

export async function generatePDF(content: string, fileName: string): Promise<string> {
  try {
    const htmlContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: 'Arial', sans-serif;
            direction: rtl;
            text-align: right;
            padding: 20px;
            line-height: 1.8;
          }
          h1 {
            color: #2c3e50;
            border-bottom: 2px solid #3498db;
            padding-bottom: 10px;
          }
          pre {
            white-space: pre-wrap;
            font-family: 'Arial', sans-serif;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <pre>${content}</pre>
      </body>
      </html>
    `;
    
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false
    });
    
    const permanentUri = `${FileSystem.documentDirectory}${fileName}.pdf`;
    await FileSystem.moveAsync({
      from: uri,
      to: permanentUri
    });
    
    return permanentUri;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
}

export async function sharePDF(uri: string): Promise<void> {
  try {
    const isAvailable = await Sharing.isAvailableAsync();
    
    if (isAvailable) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'مشاركة التقرير'
      });
    } else {
      throw new Error('المشاركة غير متاحة على هذا الجهاز');
    }
  } catch (error) {
    console.error('Error sharing PDF:', error);
    throw error;
  }
}

export async function sharePDFViaWhatsApp(uri: string, phoneNumber: string): Promise<void> {
  try {
    const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
    
    // على Android، نستخدم intent مباشر
    if (Platform.OS === 'android') {
      const whatsappUrl = `whatsapp://send?phone=${cleanPhone}`;
      const canOpen = await Linking.canOpenURL(whatsappUrl);
      
      if (canOpen) {
        await Linking.openURL(whatsappUrl);
        // ثم نشارك الملف
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'إرسال عبر واتساب'
        });
      } else {
        throw new Error('تطبيق واتساب غير متوفر');
      }
    } else {
      // على iOS، نشارك مباشرة
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'إرسال عبر واتساب'
      });
    }
  } catch (error) {
    console.error('Error sharing PDF via WhatsApp:', error);
    throw error;
  }
}

export async function exportDatabase(): Promise<string> {
  try {
    const dbPath = `${FileSystem.documentDirectory}SQLite/accounting.db`;
    const backupPath = `${FileSystem.documentDirectory}accounting_backup_${Date.now()}.db`;
    
    await FileSystem.copyAsync({
      from: dbPath,
      to: backupPath
    });
    
    return backupPath;
  } catch (error) {
    console.error('Error exporting database:', error);
    throw error;
  }
}

export async function importDatabase(uri: string): Promise<void> {
  try {
    const dbPath = `${FileSystem.documentDirectory}SQLite/accounting.db`;
    
    await FileSystem.copyAsync({
      from: uri,
      to: dbPath
    });
  } catch (error) {
    console.error('Error importing database:', error);
    throw error;
  }
}
