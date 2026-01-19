<script setup lang="ts">
import constants from '../constants';

const props = defineProps<{ name: string }>();

const value = constants[props.name as keyof typeof constants];

</script>
<template>
  <span>{{ value }}</span>
</template>
