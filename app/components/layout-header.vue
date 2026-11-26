<template>
  <UHeader
    class="bg-(--header-bg)"
    :ui="{ root: 'bg-(--header-bg) text-(--header-text)!',
    content: '',
    header: 'bg-(--header-bg)' }"
  >
    <template #left>
      <NuxtLink to="/home">
        <img src="/logotype.webp" alt="Blohm Fastighets AB" class="w-60" />
      </NuxtLink>
    </template>

    <template #right>
      <UNavigationMenu
        :items="items"
        :ui="{ list: 'gap-3.5 hidden lg:flex' }"
      />

      <USeparator
        size="sm"
        orientation="vertical"
        class="h-6 mx-3.5 hidden lg:block"
        :ui="{ border: 'border-(--separator) rounded-xs' }"
      />

      <UColorModeSwitch :class="{ cursor: 'pointer' }" />
    </template>

    <template #toggle="{ open, toggle, ui }">
      <UButton
        size="xl"
        variant="ghost"
        color="primary"
        square
        :class="ui.toggle({ toggleSide: 'right' })"
        @click="toggle"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <motion.line
            x1="4"
            y1="6"
            x2="20"
            y2="6"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="1"
            class="outline-none"
          />
          <motion.line
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="2"
            class="outline-none"
          />
          <motion.line
            x1="4"
            y1="18"
            x2="20"
            y2="18"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="3"
            class="outline-none"
          />
        </svg>
      </UButton>
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import { motion } from "motion-v";
import type { VariantType } from "motion-v";
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Hem",
    to: "/home",
    icon: "i-lucide-house",
    active: route.path.startsWith("/home"),
  },
  {
    label: "Fastigheter",
    to: "/real-estates",
    icon: "i-lucide-warehouse",
    active: route.path.startsWith("/real-estates"),
  },
  {
    label: "Personal",
    to: "/staff",
    icon: "i-lucide-users-round",
    active: route.path.startsWith("/staff"),
  },
  {
    label: "Kontakt",
    to: "/contact",
    icon: "i-lucide-book-user",
    active: route.path.startsWith("/contact"),
  },
]);

const variants: {
  [k: string]: VariantType | ((custom: unknown) => VariantType);
} = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1,
  },
  close: (custom: unknown) => {
    const c = custom as number;
    return {
      rotate: c === 1 ? 45 : c === 3 ? -45 : 0,
      y: c === 1 ? 6 : c === 3 ? -6 : 0,
      opacity: c === 2 ? 0 : 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    };
  },
};
</script>
