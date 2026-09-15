function myFunction() {

 //結果記載用の配列を宣言
 var values = [];
 
 
 //条件に当てはまる全スレッドを取得
 var threads = GmailApp.search("label:〇〇");
 
 //各スレッド情報を取得
 threads.forEach(function(thread){
  
   //スレッド内の全メッセージを取得
   var messages = thread.getMessages();
  
   //各メッセージ情報を取得    
   messages.forEach(function(message){
    
     var getTime = message.getDate();
    
     var from = message.getFrom();

     var subject = message.getSubject();
     
     values.push([getTime,from,subject]);
  
   });
  
 });
 
 //スプレッドシートに結果を記載
 var ss = SpreadsheetApp.getActiveSpreadsheet();
 var sheet = ss.getActiveSheet();
 sheet.getRange(2,1,values.length,values[0].length).setValues(values);
 
}
