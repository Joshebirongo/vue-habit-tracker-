<script setup>
// Import the Vue.js function to manage the page
import { ref, computed, watch, h } from 'vue';
// Import the page components
import HabitCard from "../components/HabitForm.vue";
import HabitForm from "../components/HabitForm.vue";
import StatsCard from "../components/HabitForm.vue";
// Import the page CSS styles
import "../styles/HabitView.css";

// Define the variable reference (data type)
const habits = ref(
    [
        {
            id: 1,
            name: "Morning Run",
            category: "Fitness",
            priority: "High",
            completed: true
        },
        {
            id: 2,
            name: "Read Book",
            category: "Learning",
            priority: "Medium",
            completed: false
        },
        
    ]
);

const addHabit = (habit) => {
    habit.value.push({...habit, id: Date.now()});

    habit.completed = !habit.completed;
};

const total = computed(() => habits.value.length);

const completed = computed(() => habits.value.filter(h => h.completed).length);

const pending = computed(() => total.value - completed.value);

watch(habits, () => {console.log("habits updated");}, {deep: true});

</script>

<template>
    <div class="container">
        <header class="hero">
            <h1>Smart habit tracker</h1>

            <p>Build better habits every daty</p>
        </header>

        <section class="stats-grid">
            <StatsCard title="Total" :value="total" />
            <StatsCard title="Completed" :value="completed" />
            <StatsCard title="Pending" :value="pending" />
        
        </section>

        <HabitCard @create="addHabit" />

        <section class="habit-grid">
            <HabitCard
            v-for="habit in habits"
            :key="habit.id"
            :habit="habit"
            @toggle="toggleHabit"
        />
        
        </section>
    </div>
</template>