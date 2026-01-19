<script setup lang="ts">
import { useNav } from '@slidev/client';
import constants from '../constants';
import '../styles/main.css';

const { currentPage, total } = useNav();
</script>
<template>
    <footer>
        <div class="event">{{ constants.event_name }}</div>
        <div class="date">{{ constants.event_date }}</div>
        <div class="page">{{ currentPage }} / {{ total }}</div>
    </footer>
</template>
<style scoped>
footer {
    color: var(--footer-color);
    font-style: italic;
    position: absolute;
    bottom: 10px;
    left: 0;
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    font-size: 12px;

    .event::after {
        content: '-';
        color: var(--footer-color);
        margin: 0 6px;
    }

    .page {
        position: absolute;
        right: 3.5rem;
    }
}
</style>
