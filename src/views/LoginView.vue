<script setup>
import { login, users } from '@/Services/AuthService';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router=useRouter()
let inputEmail=ref('')
let inputPass=ref('')
let message= ref('')

function logIn(){
    if(inputEmail.value=== '' || inputPass.value===''){
        message.value= 'Veillez remplir les champs'
    }
    else{
        const user= users.find(user=>user.email== inputEmail.value)
        console.log(user);
        if(user){
            login(user)
            router.replace('/todo')
            localStorage.setItem('currentUser',user.email)
             inputEmail.value = ''
            inputPass.value = ''
        }
        else{
            message.value= 'Email ou mot de pass incorrect'
        }
        
        
    }

}

</script>


<template>
  <div
    class="min-h-screen flex items-center justify-center bg-cover bg-center relative"
    style="background-image: url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6');"
  >
    <!-- Overlay vert foncé pour lisibilité -->
    <div class="absolute inset-0 bg-green-900/60"></div>

    <!-- Formulaire glass -->
    <div
      class="relative z-10 w-full max-w-md p-8 rounded-2xl
             bg-white/10 backdrop-blur-xl
             border border-white/30
             shadow-2xl"
    >
      <h2 class="text-3xl font-bold text-center text-white mb-6">
        Connexion
      </h2>

      <form @submit.prevent="logIn"  class="space-y-5">
        <!-- Email -->
        <div>
          <label class="block text-white mb-2">Email</label>
          <input
          v-model="inputEmail"
            type="email"
            placeholder="Entrez votre email"
            class="w-full px-4 py-2 rounded-lg
                   bg-white/20 text-white
                   placeholder-white/70
                   focus:outline-none
                   focus:ring-2 focus:ring-green-400"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-white mb-2">Mot de passe</label>
          <input
          v-model="inputPass"
            type="password"
            placeholder="Entrez votre mot de passe"
            class="w-full px-4 py-2 rounded-lg
                   bg-white/20 text-white
                   placeholder-white/70
                   focus:outline-none
                   focus:ring-2 focus:ring-green-400"
          />
        </div>
        <!-- message d'erreur -->
                <samp >{{ message }} </samp>


        <!-- Button -->
        <button
          type="submit"
          class="w-full py-2 rounded-lg
                 bg-green-500 hover:bg-green-600
                 text-white font-semibold
                 transition duration-300"
        >
          Se connecter
        </button>
      </form>

      <p class="text-center text-white/80 mt-6">
        Pas encore de compte ?
        <router-link
          to="/inscription"
          class="text-green-300 hover:underline"
        >
          S'inscrire
        </router-link>
      </p>
    </div>
  </div>
</template>


<style scoped>


</style>