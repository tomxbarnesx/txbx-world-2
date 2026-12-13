<template>
    <div class="container mx-auto px-4 pt-24 pb-8">
        <PoemContainer>
            <NuxtPage />
        </PoemContainer>
        <ClientOnly>
            <HydraCanvas />
        </ClientOnly>
    </div>
</template>
