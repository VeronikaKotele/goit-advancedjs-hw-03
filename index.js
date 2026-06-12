import{r as e}from"./assets/rolldown-runtime-QTnfLwEv.js";import{n as t,r as n,t as r}from"./assets/vendor-BpTRa9aL.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var i=e(n(),1),a={galleryList:document.querySelector(`.gallery`),preloader:document.querySelector(`.loader`)},o=new t(`.gallery .gallery-link`,{captionsData:`alt`,captionDelay:250}),s=({webformatURL:e,largeImageURL:t,tags:n,likes:r,views:i,comments:a,downloads:o})=>`
        <li class="gallery-card">
          <a class="gallery-link" href="${t}">
            <img class="gallery-img" src="${e}" alt="${n}" />
            <div class="gallery-info">
              <p class="info-item">
                <b>Likes</b><br>${r}
              </p>
              <p class="info-item">
                <b>Views</b><br>${i}
              </p>
              <p class="info-item">
                <b>Comments</b><br>${a}
              </p>
              <p class="info-item">
                <b>Downloads</b><br>${o}
              </p>
            </div>
          </a>
        </li>
    `;function c(e){let n=e.map(s);a.galleryList.innerHTML=n.join(``),o.destroy(),o=new t(`.gallery .gallery-link`,{captionsData:`alt`,captionDelay:250})}function l(){a.galleryList.innerHTML=``}function u(){a.preloader.classList.add(`is-active`)}function d(){a.preloader.classList.remove(`is-active`)}function f(e){var t=`https://pixabay.com/api/?key=56249850-2890ef4ae395e56110e799aa8&q=`+encodeURIComponent(e)+`&image_type=photo&orientation=horizontal&safesearch=true`;return r.get(t).then(e=>{if(!e||e.status!==200)throw Error(`HTTP error! status: ${e?e.status:`unknown`}`);return e.data}).catch(e=>(console.error(e),null))}({searchForm:document.querySelector(`.form`),galleryList:document.querySelector(`.gallery`),preloader:document.querySelector(`.loader`)}).searchForm.addEventListener(`submit`,async e=>{e.preventDefault();let{target:t}=e,n=t.elements.search_text.value.trim();if(!n){i.default.show({title:`Hey`,message:`What would you like to add?`});return}l(),u(),f(n).then(e=>{if(e&&e.totalHits>0)c(e.hits),i.default.show({title:`Success`,message:`Found ${e.totalHits} images!`});else throw Error(`Sorry, there are no images matching your search query. Please try again!`)}).catch(e=>{i.default.show({title:`Error`,message:`Sorry, a problem occurred while fetching images. Please try again later.`}),console.error(e)}).finally(()=>{d()})});
//# sourceMappingURL=index.js.map