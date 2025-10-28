//shelter choosing logic

function shelter(AGEo, AGEc, GENDER, LTH, RB, HF, SAI, lt, lon, link){
    this.AGEo = AGEo; 
    this.AGEc = AGEc; 
    this.GENDER = GENDER; 
    this.LTH = LTH; 
    this.RB = RB; 
    this.HF = HF; 
    this.SAI = SAI; 
    this.lt = lt; 
    this.lon = lon;
    this.val = 0; 
    this.link = link; 
}

let shelterList = [];

//Patrick Henry Shelter
let shelterPHS = new shelter(0, 120, "N/A", "false", "false", "true", "false", 38.86633157585428, -77.15034081466779, "https://virginianavigator.org/program/30674/patrick-henry-family-shelter");
shelterList.push(shelterPHS);

//Path Forward
let shelterPF = new shelter(0, 120, "N/A", "true", "false", "true", "false", 38.889743768622694, -77.08298063258678, "https://pfva.org/");
shelterList.push(shelterPF);

//La Casa
let shelterLC = new shelter(30, 120, "Male", "true", "false", "false", "false", 38.95144448545033, -77.08065194121387, "https://friendshipplace.org/programs-outreach/la-casa/");
shelterList.push(shelterLC);

//Adam's Place 
let shelterAP = new shelter(18, 120, "Male", "true", "true", "false", "false", 38.95144448545033, -77.08065194121387, "https://www.catholiccharitiesdc.org/program/adams-place-emergency-shelter/");
shelterList.push(shelterAP);

//Harriet Tubman
let shelterHT = new shelter(18, 120, "Female", "true", "true", "false", "false", 38.88342060055018, -76.97263995699612, "https://www.catholiccharitiesdc.org/program/harriet-tubman-womens-shelter/");
shelterList.push(shelterHT);

//St. Josephine Bakhita
let shelterSJP = new shelter(18, 120, "Female", "true", "true", "false", "false", 38.96342913308567, -77.02829904477262, "https://www.catholiccharitiesdc.org/program/bakhita-womens-shelter/");
shelterList.push(shelterSJP);

//House of Help City of Hope Inc
let shelterHCHI = new shelter(18, 120, "N/A", "false", "false", "false", "true", 38.86163322186621, -76.98257755884558, "https://www.yelp.com/biz/house-of-help-city-of-hope-washington");
shelterList.push(shelterHCHI);

let myAgeC = 0; 
let myGenderC = "";
let myLTHC = ""; 
let myRBC = "";
let myHFC = "";
let mySAIC = "";

document.getElementById("ageC").addEventListener("input", function(event){
    myAgeC = event.target.value; 
    updateMap();
});

document.getElementById("genderC").addEventListener("change", function(event){
    myGenderC = event.target.value; 
    updateMap();
});

document.getElementById("lthC").addEventListener("change", function(event){
    myLTHC = event.target.value; 
    updateMap();
});

document.getElementById("rbC").addEventListener("change", function(event){
    myRBC = event.target.value; 
    updateMap();
});

document.getElementById("hfC").addEventListener("change", function(event){
    myHFC = event.target.value; 
    updateMap();
});

document.getElementById("saiC").addEventListener("change", function(event){
    mySAIC = event.target.value; 
    updateMap();
});


function sortShelterList(){

    let myShelter = new shelter(0, myAgeC, myGenderC, myLTHC, myRBC, myHFC, mySAIC);

    //assign points based off of similarities between the inputs and each shelter
    for (let i =0; i < shelterList.size; i++){
        shelterList[i].val += (myShelter.AGEc >= shelterList[i].AGEo && myShelter.AGEc <= shelterList[i].AGEc) ? 1 : 0;
        shelterList[i].val += (myShelter.GENDER == shelterList[i].GENDER || shelterList[i].GENDER == "N/A") ? 1 : 0;
        shelterList[i].val += (myShelter.LTH == shelterList[i].LTH) ? 1 : 0;
        shelterList[i].val += (myShelter.RB == shelterList[i].RB) ? 1 : 0;
        shelterList[i].val += (myShelter.HF == shelterList[i].HF) ? 1 : 0;
        shelterList[i].val += (myShelter.SAI == shelterList[i].SAI) ? 1 : 0;
    }

    //sort the array from greatest to least points

    for (let i = 0; i < shelterList.length; i++){
        let gI = 0;
        for (let j = i; j < shelterList.length; j++){
            gI = (shelterList[j].val > shelterList[gI].val) ? j : gI;
        }
        let h = shelterList[i];
        shelterList[i] = shelterList[gI];
        shelterList[gI] = h; 
    }
}

// Initialize and add the map
let map;

async function initMap(shelterList) {
  this.shelterList = shelterList; 
  // The location of DC
  const position = { lat: 38.9072, lng: -77.0369 };
  // Request needed libraries.
  //@ts-ignore
  const { Map } = await google.maps.importLibrary("maps");
  const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

  // The map, centered at DC
  map = new Map(document.getElementById("map"), {
    zoom: 10,
    center: position,
    mapId: "DEMO_MAP_ID",
  });

  const m1Lat = shelterList[0].lt;
  const m1Lon = shelterList[0].lon;
  const m2Lat = shelterList[1].lt;
  const m2Lon = shelterList[1].lon;
  const m3Lat = shelterList[2].lt;
  const m3Lon = shelterList[2].lon;

   const marker1 = new AdvancedMarkerElement({
    map: map,
    position: {lat: m1Lat, lng: m1Lon},
    title: "Most in Common",
    gmpClickable: true,
  });

   const marker2 = new AdvancedMarkerElement({
    map: map,
    position: {lat: m2Lat, lng: m2Lon},
    title: "Second-most in Common",
    gmpClickable: true,    
  });

   const marker3 = new AdvancedMarkerElement({
    map: map,
    position: {lat: m3Lat, lng: m3Lon},
    title: "Third-most in Common",
    gmpClickable: true, 
  });  

  marker1.addListener("click", ({domEvent, latLng}) => {
    window.open(shelterList[0].link);
    })

    marker2.addListener("click", ({domEvent, latLng}) => {
      window.open(shelterList[1].link);
    })

    marker3.addListener("click", ({domEvent, latLng}) => {
        window.open(shelterList[2].link);
    })
    }

initMap(shelterList);

function updateMap(){
    sortShelterList();
    initMap(shelterList);
}

