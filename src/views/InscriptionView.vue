<script setup>
import { addUsers } from '@/Services/AuthService';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

let email=ref('')
let name=ref('')
let password=ref('')
let comfirme=ref('')
let message=ref('')
let success=ref(false)

function addUser(){
    const newUser={
        id:Date.now(),
        name:name.value,
        email:email.value,
        password:password.value
    }
    if(password.value!== comfirme.value){
        message.value='Les mots de pass doivent être identiques'
        success.value=false
        return
    }

    const ajout = addUsers(newUser)
    message.value= ajout.message
    success.value= ajout.success
    console.log(ajout);
    
    if(ajout.success){
        router.push({name:'login'})
        name.value='',
        email.value= '',
        password.value='',
        comfirme.value=''
    }

}


</script>


<template>
  <div
    class="min-h-screen w-full flex items-center justify-center overflow-hidden relative"
    style="background-image: url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80'); 
           background-size: cover; 
           background-position: center center;"
  >
    <!-- Overlay sombre vert nature -->
    <div class="absolute inset-0 bg-green-900/50"></div>

    <!-- Formulaire glass -->
    <div
      class="relative z-10 w-full max-w-md p-8 rounded-2xl
             bg-white/10 backdrop-blur-xl
             border border-white/30
             shadow-2xl
             transform transition duration-700 hover:scale-105"
    >
      <h2 class="text-3xl font-bold text-center text-white mb-6">
        Inscription
      </h2>

      <form  @submit.prevent="addUser()"  class="space-y-5">
          <!-- Name -->
          <div>
            <label class="block text-white mb-2">Name</label>
            <input
            v-model="name"
              type="text"
              placeholder="Entrez votre nom"
              class="w-full px-4 py-2 rounded-lg
                     bg-white/20 text-white
                     placeholder-white/70
                     focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-white mb-2">Email</label>
            <input
            v-model="email"
              type="email"
              placeholder="Entrez votre email"
              class="w-full px-4 py-2 rounded-lg
                     bg-white/20 text-white
                     placeholder-white/70
                     focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

        <!-- Mot de passe -->
        <div>
          <label class="block text-white mb-2">Mot de passe</label>
          <input
            v-model="password"

            type="password"
            placeholder="Entrez votre mot de passe"
            class="w-full px-4 py-2 rounded-lg
                   bg-white/20 text-white
                   placeholder-white/70
                   focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <!-- Confirmer le mot de passe -->
        <div>
          <label class="block text-white mb-2">Confirmer le mot de passe</label>
          <input
            v-model="comfirme"
          
            type="password"
            placeholder="Confirmez votre mot de passe"
            class="w-full px-4 py-2 rounded-lg
                   bg-white/20 text-white
                   placeholder-white/70
                   focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <!-- message -->

        <p>{{ message }}</p>

        <!-- Button -->
        <button
          type="submit"
          class="w-full py-2 rounded-lg
                 bg-green-500 hover:bg-green-600
                 text-white font-semibold
                 transition duration-300"
        >
          S'inscrire
        </button>
      </form>

      <p class="text-center text-white/80 mt-6">
        Déjà un compte ?
        <router-link
          to="/"
          class="text-green-300 hover:underline"
        >
          Connectez-vous
        </router-link>
      </p>
    </div>
  </div>
</template>

<style>
/* Empêche tout scroll */
body, html {
  overflow: hidden;
  height: 100%;
  margin: 0;
}
</style>


<style scoped>


</style>