const shortenBtn = document.getElementById('shortenBtn');
const longLink = document.getElementById('longLink');
const shortLinkContainer = document.getElementById('shortLinkContainer');
const shortLinkDiv = document.getElementById('shortLink');
const copyBtn = document.getElementById('copyBtn');

shortenBtn.addEventListener('click', () => {
    const url = longLink.value.trim();
    if(!url){
        alert('الرجاء إدخال الرابط!');
        return;
    }

    // استخدام is.gd API لتقصير الرابط الحقيقي
    fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`)
    .then(response => response.text())
    .then(shortUrl => {
        shortLinkDiv.textContent = shortUrl;
        shortLinkContainer.style.display = 'block';
    })
    .catch(err => {
        alert('حدث خطأ، حاول مرة أخرى.');
        console.error(err);
    });
});

copyBtn.addEventListener('click', () => {
    const temp = document.createElement('textarea');
    temp.value = shortLinkDiv.textContent;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    alert('تم نسخ الرابط!');
});