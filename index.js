async function getCurrentIP() {
    const apis = [
        'https://api.ipify.org?format=json',
        'https://api64.ipify.org?format=json',
        'https://ipinfo.io/json'
    ];
    
    for (const api of apis) {
        try {
            const response = await fetch(api);
            const data = await response.json();
            return data.ip || data.ip_address; // Tùy API trả về
        } catch (error) {
            console.warn(`API ${api} failed, trying next...`);
            continue;
        }
    }
    
    throw new Error('Tất cả API đều thất bại');
}

// Sử dụng
getCurrentIP().then(ip => {
    console.log('IP hiện tại:', ip);
}).catch(error => {
    console.error('Lỗi:', error);
});
