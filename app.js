document.addEventListener('DOMContentLoaded', () => {
    searchImages();

   
});

 const searchImages = () => {
        const query ='flowers';
        fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=9&orientation=landscape&size=large`, {
            headers: {
                Authorization: 'EcZPky6zpH8tov7SnWDH6zv2CIWeV4lxFUckEZcvsCPf6VsMIAz7TjXu'
            }
        })

        .then(response => response.json())

        .then(data => {
            const urls = data.photos.map(photo => photo.src.portrait);
            displayImages(urls);
        })

        .catch(error => {

            console.error(error);
        });
    };

    const displayImages = (urls) =>{

        const imgSection = document.querySelector('#img-section');
        
        urls.forEach(url => {
            
            const img = document.createElement('img');
            img.src = url;

            img.classList.add('w-auto', 'rounded-xl');

            imgSection.appendChild(img); 
        });
    }