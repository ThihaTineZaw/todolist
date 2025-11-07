import { getFirestore, doc, collection, addDoc,onSnapshot,deleteDoc,updateDoc, Timestamp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const select = (selector) => document.querySelector(selector);
const selectAll = (selector) => document.querySelector(selector);
const displayBox = select('#displayBox');


const db = getFirestore();
const docRef = collection(db, 'notes');
const button = select('form');




// Custom addDoc function
async function addingDoc(docRef, noteDetails) {
    try {
        await addDoc(docRef, noteDetails);
        console.log('Document written with ID:', docRef.id);
    } catch (error) {
        console.error('Error adding document:', error);
    }
}

// custom update function for done or not done
async function updateDocStatus(docRef,id, updatedDetails) {
    try{

        await updateDoc(doc(docRef,id),updatedDetails);
        console.log('Document successfully updated');

    }catch(error){
        console.error(error);
    }
}

// custom delete function 

async function deletingDoc(docRef,id){
    try{
        await deleteDoc(doc(docRef,id)).then(()=>{
            window.alert('delete successfully');
        });
    }catch(error){
        console.log(error)
    }
}


button.addEventListener('submit', async function(e) {
    e.preventDefault();
    const noteInput = select('#notemsg');
    const note = noteInput.value.trim();

    if (note !== '') {
        const noteDetails = {
            note: note,
            done: false,
            time: Timestamp.now()
        };
        
        // Use the custom function
        addingDoc(docRef, noteDetails);
        noteInput.value = '';
    } else {
        window.alert('Missing the note');
    }
});


// catch live notes data from firebase 
const liveNotes = onSnapshot(collection(db, 'notes'), (snapshot) => {
    displayBox.innerHTML = ''; 
      snapshot.docs.forEach((doc) => {
        displayBox.innerHTML += ` <div class="flex gap-5 m-3 py-3 border-b border-b-2 border-slate-800 md:justify-between">
             <input
          type="checkbox" ${doc.data().done ? 'checked' : ''}
          class="appearance-none w-6 h-6 border-2 border-gray-400 rounded-full checked:bg-green-500 checked:border-green-400 transition-all duration-100 cursor-pointer"
        >
         <div class='flex flex-col  md:flex-row md:items-center gap-2 md:gap-0'>
             <h2 class="${doc.data().done ? 'italic line-through' : '' }" data-id=${doc.id}>${doc.data().note}</h2>
            <span class="text-xs italic mx-0 md:mx-2">(${dateFns.formatDistance(doc.data().time.toDate(), new Date(), { addSuffix: true })})</span>
            </div>
               <div class="hidden md:block">
                <button class="bg-rose-400 border border-2 border-rose-300 rounded-sm mx-1 px-1 hover:bg-rose-600 transition-all duration-200 deleteBtn" data-id=${doc.id}>
                    <i class="fa-solid fa-trash"></i>
                </button>
                <button class="bg-blue-400 border border-2 border-blue-300 rounded-sm mx-1 px-1 hover:bg-blue-600 transition-all duration-200 ">
                   <i class="fa-solid fa-pen-to-square"></i>
                </button>
            </div>
          </div>`;
        console.log(doc.data(),doc.id);
      });

})

// check uncheck or checked in notes 
displayBox.addEventListener('click', function(e) {
    if (e.target.type === 'checkbox') {
        if (e.target.checked) {
            
            e.target.nextElementSibling.querySelector('h2').classList.add('line-through');
            e.target.nextElementSibling.querySelector('h2').classList.add('italic');
            let id = e.target.nextElementSibling.querySelector('h2').getAttribute('data-id');
             updateDocStatus(docRef, id , { done: true });

        }else{
               e.target.nextElementSibling.querySelector('h2').classList.remove('line-through');
               e.target.nextElementSibling.querySelector('h2').classList.remove('italic');
               let id = e.target.nextElementSibling.querySelector('h2').getAttribute('data-id');
                 updateDocStatus(docRef, id , { done: false });
        }
    }
    
    if(e.target.type === 'button' || e.target.closest('button')){
       
       let id = e.target.closest('button').getAttribute('data-id');
        window.confirm('Are you sure?')
        
        if(true){
            deletingDoc(docRef,id);
        }
       
    
    }
});






