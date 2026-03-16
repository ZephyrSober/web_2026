<script setup>
const props = defineProps({
  id: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    default: ""
  },
  modelValue: {
    type: String,
    default: ""
  },
  type: {
    type: String,
    default: "text"
  },
  placeholder: {
    type: String,
    default: ""
  },
  autocomplete: {
    type: String,
    default: ""
  },
  error: {
    type: String,
    default: ""
  }
});

const emit = defineEmits(["update:modelValue", "blur"]);

function handleInput(event) {
  emit("update:modelValue", event.target.value);
}

function handleBlur(event) {
  emit("blur", event);
}
</script>

<template>
  <div class="field">
    <label class="field-label" :for="id">
      <span>{{ label }}</span>
      <small v-if="caption">{{ caption }}</small>
    </label>

    <input
      :id="id"
      class="field-input"
      :class="{ 'field-input--error': error }"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? `${id}-error` : undefined"
      @input="handleInput"
      @blur="handleBlur"
    />

    <p v-if="error" :id="`${id}-error`" class="field-error" role="alert">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: 8px;
}

.field-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  font-size: 14px;
  font-weight: 600;
}

.field-label small {
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
}

.field-input {
  width: 100%;
  padding: 13px 14px;
  border-radius: 16px;
  border: 1px solid rgba(17, 17, 17, 0.1);
  background: rgba(255, 255, 255, 0.92);
  color: var(--text);
  font-size: 15px;
  outline: none;
  transition:
    border-color 180ms ease,
    transform 180ms ease,
    box-shadow 180ms ease;
}

.field-input::placeholder {
  color: #8d8d92;
}

.field-input:focus {
  border-color: rgba(255, 105, 0, 0.48);
  transform: translateY(-1px);
  box-shadow: 0 0 0 4px rgba(255, 105, 0, 0.12);
}

.field-input--error,
.field-input--error:focus {
  border-color: rgba(217, 63, 11, 0.52);
  box-shadow: 0 0 0 4px rgba(217, 63, 11, 0.12);
}

.field-error {
  margin: 0;
  color: var(--danger);
  font-size: 12px;
}
</style>
