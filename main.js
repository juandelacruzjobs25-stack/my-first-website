// 1. 先抓取 HTML 裡的元素 (就像找到水電線路的端點)
var onButton = document.getElementById("onButton");
var offButton = document.getElementById("offButton");
var textElement = document.getElementById("myText");

// 2. 設定「開燈」的動作
onButton.onclick = function() {
  textElement.innerText = "燈亮了！房子變得好溫暖！✨";
  document.body.style.backgroundColor = "#FFFDE7"; // 背景變亮黃色
  textElement.style.color = "#FF9800";             // 文字變橘色
  
  onButton.style.display = "none";                 // 把開燈按鈕藏起來
  offButton.style.display = "inline-block";        // 把關燈按鈕秀出來
};

// 3. 設定「關燈」的動作
offButton.onclick = function() {
  textElement.innerText = "現在房子裡黑漆漆的...";
  document.body.style.backgroundColor = "#eee";    // 背景變回淺灰色
  textElement.style.color = "#333";                // 文字變回深灰色
  
  offButton.style.display = "none";                // 把關燈按鈕藏起來
  onButton.style.display = "inline-block";         // 把開燈按鈕秀出來
};