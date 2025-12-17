document.addEventListener('DOMContentLoaded', () => {

    const searchBtn = document.querySelector('#search-btn');
    searchBtn.addEventListener('click',() => {
        searchImages();
    });
    
    searchImages();

   
});

 const searchImages = () => {
        const query = document.querySelector('#query').value || 'Nature';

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
        imgSection.innerHTML = '';
        
        urls.forEach(url => {
            
            const img = document.createElement('img');
            img.src = url;

            img.classList.add('w-auto', 'rounded-xl','cursor-pointer', 'hover:scale-105', 'transition-all', 'duration-500');
            img.addEventListener('click', () => {
                setPrimaryImage(url);
            });

            imgSection.appendChild(img); 
        });
    };


    const setPrimaryImage = (url) => {
        const primaryImg = document.querySelector('#primary-img');
        primaryImg.src = url;
        
      
    };