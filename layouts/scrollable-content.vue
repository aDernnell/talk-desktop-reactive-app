<template>
    <div class="slidev-layout scrollable-content">
        <div>
            <slot />
        </div>
        <div class="content">
            <slot name="content" />
        </div>
    </div>
</template>
<style>
    .slidev-layout.scrollable-content {
        display: flex;
        flex-direction: column;

        .content {
            overflow-y: auto;
            /* Only apply in screen mode, not print */
        }
        @media print {
            .content {
                overflow-y: visible !important;
            }
        }
    }
</style>
