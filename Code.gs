function myFunction() {

 //結果記載用の配列を宣言
 const values = [];
 
 
 //条件に当てはまる全スレッドを取得
 const threads = GmailApp.search("label:〇〇");
 
 //各スレッド情報を取得
 threads.forEach(function(thread){
  
   //スレッド内の全メッセージを取得
   const messages = thread.getMessages();
  
   //各メッセージ情報を取得    
   messages.forEach(function(message){
    
     const getTime = message.getDate();
    
     const from = message.getFrom();

     const subject = message.getSubject();
     
     values.push([getTime,from,subject]);
  
   });
  
 });
 
 //スプレッドシートに結果を記載
 const ss = SpreadsheetApp.getActiveSpreadsheet();
 const sheet = ss.getActiveSheet();
 sheet.getRange(2,1,values.length,values[0].length).setValues(values);
 
}
