function calculate() {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const tileArea = 900; // 타일 종류 제거 후 고정값 900cm² (30cm x 30cm)
    const resultDiv = document.getElementById('result');
    
    if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
        resultDiv.innerHTML = '유효한 치수를 입력하세요.';
        resultDiv.focus();
        return;
    }
    
    const area = length * width;
    const tilesNeeded = Math.ceil(area / tileArea);
    
    resultDiv.innerHTML = `필요한 타일 수: ${tilesNeeded} 개`;
}