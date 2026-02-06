//  document.addEventListener("DOMContentLoaded", () => {
  
  
//   // Select all thumbnails (you already use these)
//   const thumbnails = document.querySelectorAll(".photos, .photos-2, .vid");

//   thumbnails.forEach((thumb) => {
//     thumb.style.cursor = "pointer";

//     thumb.addEventListener("click", () => {
//       // Get YouTube link from data attribute
//       let ytLink = thumb.getAttribute("data-yt");

//       if (ytLink) {
//         window.open(ytLink, "_blank"); // open YouTube
//       } else {
//         alert("No YouTube link added for this thumbnail. Add data-yt=\"YOUR_URL\" in HTML.");
//       }
//     });
//   });
// });

document.addEventListener("DOMContentLoaded", ()=>{
const thumbails = document.querySelectorAll(".photos, .photos-2, .vid")
thumbails.forEach((thumb)=>{
  thumb.style.cursor="pointer";
 thumb.addEventListener("click", ()=>{
   let links = thumb.getAttribute("data-yt");
  if(links){
    window.open(links, "_blank");
  }else
    alert("please add the link😵‍💫😵");
 });  
});
});