<template>
  <VaModal
    :mobile-fullscreen="false"
    size="small"
    hide-default-actions
    max-width="380px"
    model-value
    close-button
    @update:modelValue="emits('cancel')"
  >
    <h1 class="va-h5 mb-4">Edit name</h1>
    <VaForm ref="form" @submit.prevent="submit">
      <VaInput v-model="name" :rules="nameRules" class="mb-4" label="Name" placeholder="Name" />
      <div class="flex flex-col-reverse md:flex-row md:items-center md:justify-end md:space-x-4">
        <VaButton :style="buttonStyles" preset="secondary" color="secondary" @click="emits('cancel')"> Cancel</VaButton>
        <VaButton :style="buttonStyles" class="mb-4 md:mb-0" type="submit" @click="submit"> Save</VaButton>
      </div>
    </VaForm>
  </VaModal>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { useUserStore } from '../../../stores/user-store'

import { buttonStyles } from '../styles'
import { useForm, useToast } from 'vuestic-ui'

const store = useUserStore()

const { validate } = useForm('form')
const { init } = useToast()

const emits = defineEmits(['cancel'])

const name = ref<string>(store.userName)

const nameRules = [(v: string) => !!v || 'Name field is required']

const submit = () => {
  if (!validate()) {
    return
  }

  if (name.value === store.userName) {
    return emits('cancel')
  }

  store.changeUserName(name.value)
  init({ message: "You've successfully changed your name", color: 'success' })
  emits('cancel')
}
</script>

<style lang="scss">
// TODO temporary before https://github.com/epicmaxco/vuestic-ui/issues/4020 fix
.va-modal__inner {
  min-width: 326px;
}
</style>
