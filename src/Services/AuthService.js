import { ref } from "vue"

let logout = ref(false)

export let users= JSON.parse(localStorage.getItem("users")) || []

function saveUsers(){ // sauvegader la table user
    localStorage.setItem('users', JSON.stringify(users))
}

export const addUsers = (newUser) => { // ajout d'un user
    const existUser = users.find(u => u.email === newUser.email)
    if(existUser){
        return{ success:'false', message:'email déjà utilisé'}
    }
     
        users.push(newUser)
        saveUsers()
        console.log(users);
        
        return {
            success:'true' , message:'Inscription réussie!'
        
    }
}

export const login =(user)=> {
    localStorage.setItem('user',JSON.stringify(user))
    logout.value=true
}