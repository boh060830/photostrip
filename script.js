function loadSingleImage(fileName, onLoaded) {
  const img = new Image();
  img.crossOrigin = 'anonymous'; // 若圖片放於支援 CORS 的主機可避免污染畫布
  img.onload = () => {
    console.log('✅ 載入成功：', fileName);
    onLoaded(img);
  };
  img.onerror = () => {
    console.error('❌ 載入失敗，請檢查檔名或路徑：', fileName);
  };
  img.src = encodeURI(fileName);
}