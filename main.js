const ratio = 0.1;
const options = {
   // root: document.querySelector('.wrapper'),
    root: null, // parce qu'on veut que ça lance directement quand l'element est visible à l'écran.
    rootMargin:'0px',// on peut rajouter des marges sur les cotés pour dire qu'il faut que ça aie dépasser cette marge pour etre visible.
    threshold:ratio // (ici :10% de l'élément visible) à partir de quel moment mon système d'intersection doit être détecté , si 1 , il faut que l'élément entier soit visible par exemple
}
console.log(document.querySelectorAll('[class*="anim-"]'));
const handleIntersect = (entries, observer) =>{
    entries.forEach(function(entry){
        console.log(entry.intersectionRatio); // ratio d'intersection : 0.13.. ça veut dire que 13% de l'élément est  devenu visible parce que dans le threshold , on attend 10% pour que l'élément soit visible. à l'inverse , quand on sort de l'élément , on remarque qu'on passe aux alentours de 0.9% , c'est moins que le threshold donc l'élément repasse invisible...

        if(entry.intersectionRatio > ratio){
            console.log('visible');
            entry.target.classList.add('box-visible')
            observer.unobserve(entry.target)// si on veut observer qu'une fois
        }else{
            console.log('invisible');
            //entry.target.classList.remove('box-visible')
        }
    })
    console.log('handleIntersect');
}

const observer = new IntersectionObserver(handleIntersect, options)

// 1°°°° pour un seul sélector dans le wrapper
// observer.observe(document.querySelector('.reveal')) 



// 2°°°° pour plusieurs sélectors dans le header avec des class identiques
document.querySelectorAll('.reveal').forEach(function(r){
    observer.observe(r)// on boucle pour chaque élément avec la meme class
})



// 3°°°° pour plusieurs sélectors dans le header avec des class différentes
document.querySelectorAll('[class*="anim-"]').forEach(function(r){
    observer.observe(r);
})




//test complet 
const fadeRight = (entries, observer2)=>{
    entries.forEach(function(entry){
        console.log('block =>',entry.intersectionRatio);
        if(entry.intersectionRatio > ratio){
            entry.target.classList.add('block-visible')
        }else{
            entry.target.classList.remove('block-visible')
        }
    })
}

const observer2 =  new IntersectionObserver(fadeRight, options)

observer2.observe(document.querySelector('.block-1'))