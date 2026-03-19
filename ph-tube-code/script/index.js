// buttton korsi
function loadCatagory() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
}

function displayCategory(categories) {
     console.log(categories)
  for (let cat of categories) {
    console.log(cat)
    const categoryContainer = document.getElementById("catagorie-container");
    const catagoryDiv = document.createElement("div");
    catagoryDiv.innerHTML = `
      <button id="btn-${cat.category_id}" onclick = "videoCategory(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>
    `;
    categoryContainer.append(catagoryDiv);
  }
}

// {category_id: '1003', video_id: 'aaaf', thumbnail: 'https://i.ibb.co/5LRQkKF/stick-and-stones.jpg', title: 'Sticks & Stones', authors: Array(1), …}
// authors
// :
// [{…}]
// category_id
// :
// "1003"
// description
// :
// "Dave Chappelle's 'Sticks & Stones' has garnered 113K views and remains a controversial yet highly engaging piece of stand-up comedy. Known for his fearless approach, Dave dives into a wide range of topics, delivering his unique perspective with wit and sharp humor. As a verified artist, Dave's comedy is raw, honest, and unapologetically funny."
// others
// :
// {views: '113K', posted_date: ''}
// thumbnail
// :
// "https://i.ibb.co/5LRQkKF/stick-and-stones.jpg"
// title
// :
// "Sticks & Stones"

const loadVideo = ()=> {
    fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
    .then(response=> response.json())
    .then(data=> {
        removeActiveClass()
        document.getElementById('btn-all').classList.add('active')
        displayVideo(data.videos)
    
    })
}

const displayVideo = (videos)=>{
     const videoContainer = document.getElementById('video-container')
        videoContainer.innerHTML = ""
        if(videos.length==0){
            videoContainer.innerHTML = `
                <div class="col-span-full text-center flex flex-col  items-center py-20">
            <img class="w-[120px]" src="assests/Icon.png" alt="">
            <h2 class="font-bold text-2xl">Oops!! Sorry, There is no content here</h2>
        </div> 
            `
        }
    console.log(videos)
    videos.forEach(video => {
       console.log(video)
       
        const videoContainerDiv = document.createElement('div')
        videoContainerDiv.innerHTML = `
 <div class="card bg-base-100 ">
          <figure class="relative">
            <img class="w-full h-[170px] object-cover" src="${video.thumbnail}" alt="Shoes" />
            <span
              class="absolute bottom-2 right-3 text-white text-sm bg-black px-3 rounded"
              >3hrs 56 min ago</span
            >
          </figure>
          <div class=" flex gap-3 px-0 py-5">
            <div class="profile">
              <div class="avatar">
                <div
                  class="ring-primary ring-offset-base-100 w-7 rounded-full ring-2 ring-offset-2"
                >
                  <img
                    src="${video.authors[0].profile_picture}"
                  />
                </div>
              </div>
            </div>
            <div class="intro">
                <h2 class="font-semibold text-sm">Midnight Serenade </h2>
                
        <p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name}
        ${video.authors[0].verified == true ?  ` <img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt="">`:` `}
        
        </p>
                
                <p class="text-sm text-gray-400">${video.others.views}</p>
            </div>
          </div>
        <button onclick="loadVideoDeatils('${video.video_id}')" id="details-btn" class="btn btn-wide">Show Details</button>

        </div>
        `
        videoContainer.append(videoContainerDiv)
   })
}

const videoCategory = (id)=>{
       
       const url =  `https://openapi.programming-hero.com/api/phero-tube/category/${id}`
       console.log(url)
       fetch(url)
       .then(res=> res.json())
       .then(data=>{
           displayVideo(data.category)
           const clickedButton = document.getElementById( `btn-${id}`)
           removeActiveClass()
           console.log(clickedButton)
           clickedButton.classList.add('active')
       })
}

function removeActiveClass(){
    const activeClass=document.getElementsByClassName('active')
    for(let btn of activeClass){
      btn.classList.remove('active')
    }
}

const loadVideoDeatils = (video)=>{
    console.log(video)
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${video}`
    fetch(url)
    .then(res=> res.json())
     .then(data=> displayVideoDetails(data.video))
}

const displayVideoDetails = (video)=>{
  console.log(video)
  document.getElementById('video_detaile').showModal()
  const detailContainer = document.getElementById('detaile-container')
  detailContainer.innerHTML = `
  <div class="card bg-base-100 image-full w-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title"></h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
     
    </div>
  </div>
</div>
  `
}


loadCatagory();


