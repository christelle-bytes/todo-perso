<script setup>
import { ref, computed } from 'vue'
import Swal from 'sweetalert2'

const newTask = ref('')
const tasks = ref([])

const editingId = ref(null)
const editedText = ref('')

const textCount= computed(()=>{
  return tasks.value.length
})

const completedCount = computed(() => {
  return tasks.value.filter(task => task.completed).length
})
const nonEff= computed(()=>{
  return tasks.value.filter(task => !task.completed).length
})

function addTask() {
  if (!newTask.value.trim()) return

  tasks.value.push({
    id: Date.now(),
    text: newTask.value,
    completed: false
  })

  newTask.value = ''
}

async function deleteTask(id) {
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: "Voulez-vous vraiment supprimer cette tâche ?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  })

  if (result.isConfirmed) {
    tasks.value = tasks.value.filter(task => task.id !== id)

    Swal.fire({
      title: 'Supprimée !',
      text: 'Tâche supprimée avec succès.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    })
  }
}

function toggleTask(task) {
  task.completed = !task.completed
}
// modification /// 
function editTask(task) {
  editingId.value = task.id
  editedText.value = task.text
}

function saveEdit(task) {
  if (!editedText.value.trim()) return

  task.text = editedText.value
  editingId.value = null
  editedText.value = ''
}
function cancelEdit() {
  editingId.value = null
  editedText.value = ''
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-200 via-green-300 to-teal-400 flex items-center justify-center p-6">
    
    <div class="w-full max-w-xl backdrop-blur-xl bg-white/40 shadow-2xl rounded-3xl p-8 border border-white/30">
      
      <h1 class="text-4xl font-extrabold text-center text-emerald-900 mb-8 tracking-wide">
        🌿 Ma Todo List
      </h1>

      <!-- Input -->
      <div class="flex gap-3 mb-8">
        <input
          v-model="newTask"
          type="text"
          placeholder="Ajouter une tâche..."
          class="flex-1 px-5 py-3 rounded-2xl bg-white/70 border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition shadow-sm"
        />

        <button
          @click="addTask"
          class="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-6 py-3 rounded-2xl transition font-semibold shadow-md"
        >
          Ajouter
        </button>
      </div>

      <!-- Liste -->
      <ul class="space-y-4">
        <li
          v-for="task in tasks"
          :key="task.id"
          class="bg-white/70 backdrop-blur-md px-5 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
        >
          <!-- Mode normal -->
          <div v-if="editingId !== task.id" class="flex items-center justify-between gap-3">

            <span
              @click="toggleTask(task)"
              class="cursor-pointer text-lg transition"
              :class="{ 'line-through text-gray-400': task.completed }"
            >
              {{ task.text }}
            </span>

            <div class="flex gap-3">
              <button
                @click="editTask(task)"
                class="text-blue-500 hover:text-blue-700 transition"
              >
                ✏️
              </button>

              <button
                @click="deleteTask(task.id)"
                class="text-red-500 hover:text-red-700 transition"
              >
                🗑️
              </button>
            </div>
          </div>

          <!-- Mode édition -->
          <div v-else class="flex gap-3">
            <input
              v-model="editedText"
              class="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-500"
              @keyup.enter="saveEdit(task)"
            />

            <button
              @click="saveEdit(task)"
              class="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition"
            >
              ✔
            </button>

            <button
              @click="cancelEdit"
              class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-xl transition"
            >
              ✖
            </button>
          </div>
        </li>
      </ul>

      <!-- Statistiques -->
      <div class="mt-8 bg-white/60 rounded-2xl p-5 shadow-inner text-center space-y-2">
        <p class="text-emerald-900 font-semibold">
          📋 Total : {{ textCount }}
        </p>
        <p class="text-green-700">
          ✅ Effectuées : {{ completedCount }}
        </p>
        <p class="text-red-500">
          ⏳ Non effectuées : {{ nonEff }}
        </p>
      </div>

    </div>
  </div>
</template>


<style scoped>


</style>