// console.log('I am js')
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") //promise of response
    .then((res) => res.json()) //promise of json data
    .then((json) => displayLesson(json.data));
};

const loadLevelWord = (id) => {
  // console.log(id)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  // console.log(url)
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayLevelWord(data.data));
};
//Now we can show each button's or  lesson level's word dynamically through the above api url
const displayLevelWord = (words) => {
  // console.log(words);
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    // alert("no word detected here")
    wordContainer.innerHTML = `
  <div class=" text-center  col-span-full py-5 rounded-2xl space-y-4 font-bangla"> 
  <img class="mx-auto" src="./images/alert-error.png" />

  <p class="text-xl font-midum text-gray-200">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
  <h2 class="font-bold text-2xl">নেক্সট Lesson এ যান</h2>
</div>
  `;
  }

  // {
  //     "id": 82,
  //     "level": 1,
  //     "word": "Car",
  //     "meaning": "গাড়ি",
  //     "pronunciation": "কার"
  // }
  words.forEach((word) => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
<div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
<h2 class="font-bold text-2xl">${
      word.word ? word.word : "শব্দ পাওয়া যায় নাই"
    }</h2>
<p class="font-semibold text-2xl">meaning /pronounciation</p>
<div class="font-medium text-2xl font-bangla">"${
      word.meaning ? word.meaning : " অর্থ পাওয়া যায় নি"
    } / ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"
    }</div>
<div class="flex justify-between items-center">
  <div class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></div>
  <div class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></div>
</div>

</div>
`;
    wordContainer.append(card);
  });
};

const displayLesson = (lessons) => {
  // console.log(lessons) If we see the Data is here then we can Vizualised it into the DOM/ UI. So, let's go to step by step:
  // 1. get the container by ID & make it empty first:
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // 2. get into every lessons
  for (let lesson of lessons) { 
    console.log(lesson);

    //  3. create Element
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
        
      <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary">
      <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
      </button >
   

  `;
    //4. append this Element into container
    levelContainer.append(btnDiv);
  }
};
loadLessons();
