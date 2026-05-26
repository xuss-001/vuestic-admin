<template>
  <h1 class="h1">Billing information</h1>

  <VaSkeletonGroup v-if="cardStore.loading">
    <VaSkeleton class="mb-4" height="160px" variant="squared" />
    <VaSkeleton class="mb-4" height="160px" variant="squared" />
    <VaSkeleton height="360px" variant="squared" />
  </VaSkeletonGroup>

  <div v-else-if="cardStore.error" class="flex flex-col items-center justify-center py-16">
    <VaIcon name="va-warning" size="48px" class="text-danger mb-4" />
    <div class="text-lg font-medium mb-2">Something went wrong</div>
    <div class="text-secondary text-center mb-6 max-w-md">{{ cardStore.error }}</div>
    <VaButton @click="cardStore.load()">Retry</VaButton>
  </div>

  <template v-else>
    <MembeshipTier />
    <PaymentInfo />
    <Invoices />
  </template>
</template>

<script lang="ts" setup>
import MembeshipTier from './MembeshipTier.vue'
import PaymentInfo from './PaymentInfo.vue'
import { usePaymentCardsStore } from '../../stores/payment-cards'
import Invoices from './Invoices.vue'

const cardStore = usePaymentCardsStore()
cardStore.load()
</script>
