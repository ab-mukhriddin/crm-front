<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
    placeholder: {
        type: String,
        default: 'Qidiruv davrini tanlang'
    },
    format: {
        type: String,
        default: 'dd.mm.yyyy'
    }
})

const emit = defineEmits(['update:modelValue', 'change'])

// Состояние
const isOpen = ref(false)
const currentDate = ref(new Date())
const startDate = ref(null)
const endDate = ref(null)

// Значение для инпута
const displayValue = ref('')

// Месяцы и дни недели
const months = [
    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
    'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
]

const weekDays = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']

// Текущий месяц и год
const currentMonth = computed({
    get: () => currentDate.value.getMonth(),
    set: (val) => {
        const newDate = new Date(currentDate.value)
        newDate.setMonth(val)
        currentDate.value = newDate
    }
})

const currentYear = computed({
    get: () => currentDate.value.getFullYear(),
    set: (val) => {
        const newDate = new Date(currentDate.value)
        newDate.setFullYear(val)
        currentDate.value = newDate
    }
})

// Годы для выпадающего списка
const yearRange = computed(() => {
    const year = new Date().getFullYear()
    return Array.from({ length: 21 }, (_, i) => year - 10 + i)
})

// Генерация дней календаря
const calendarDays = computed(() => {
    const year = currentYear.value
    const month = currentMonth.value
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    
    const days = []
    
    // Пустые ячейки до первого дня месяца
    let firstDayOfWeek = firstDay.getDay()
    if (firstDayOfWeek === 0) firstDayOfWeek = 7 // Воскресенье -> 7
    for (let i = 1; i < firstDayOfWeek; i++) {
        days.push({ number: '', date: null, empty: true })
    }
    
    // Дни месяца
    for (let d = 1; d <= lastDay.getDate(); d++) {
        const date = new Date(year, month, d)
        days.push({
            number: d,
            date: date,
            empty: false
        })
    }
    
    return days
})

// Форматирование даты
const formatDate = (date) => {
    if (!date) return ''
    const d = date.getDate().toString().padStart(2, '0')
    const m = (date.getMonth() + 1).toString().padStart(2, '0')
    const y = date.getFullYear()
    
    switch(props.format) {
        case 'dd.mm.yyyy':
            return `${d}.${m}.${y}`
        case 'yyyy-mm-dd':
            return `${y}-${m}-${d}`
        default:
            return `${d}.${m}.${y}`
    }
}

// Форматированный диапазон для инпута
const formattedRange = computed(() => {
    if (startDate.value && endDate.value) {
        return `${formatDate(startDate.value)} - ${formatDate(endDate.value)}`
    } else if (startDate.value) {
        return formatDate(startDate.value)
    }
    return ''
})


// Обновление displayValue при изменении диапазона
watch([startDate, endDate], () => {
    displayValue.value = formattedRange.value
    
    if (startDate.value && endDate.value) {
        // Создаем КОПИИ дат, чтобы не изменять оригиналы
        const start = new Date(startDate.value)
        const end = new Date(endDate.value)
        
        // Устанавливаем время
        start.setHours(0, 0, 0, 0)      // начало дня
        end.setHours(23, 59, 59, 999)   // конец дня
             
        // Отправляем объекты с датами
        emit('update:modelValue', {
            start: start,  // ← Date объект
            end: end       // ← Date объект
        })
        
        emit('change', {
            start: start,  // ← Date объект
            end: end       // ← Date объект
        })
    }
})

// Классы для дня
const getDayClasses = (day) => {
    return {
        'day': true,
        'empty': day.empty,
        'selected': !day.empty && isSelected(day.date),
        'in-range': !day.empty && isInRange(day.date),
        'start': !day.empty && isStartDate(day.date),
        'end': !day.empty && isEndDate(day.date)
    }
}

// Проверки
const isSelected = (date) => {
    if (!date) return false
    const dateStr = date.toDateString()
    return (startDate.value?.toDateString() === dateStr) ||
           (endDate.value?.toDateString() === dateStr)
}

const isInRange = (date) => {
    if (!date || !startDate.value || !endDate.value) return false
    return date > startDate.value && date < endDate.value
}

const isStartDate = (date) => {
    return startDate.value?.toDateString() === date?.toDateString()
}

const isEndDate = (date) => {
    return endDate.value?.toDateString() === date?.toDateString()
}

// Методы
const toggleCalendar = () => {
    isOpen.value = !isOpen.value
}

const closeCalendar = () => {
    isOpen.value = false
}

const prevMonth = () => {
    const newDate = new Date(currentDate.value)
    newDate.setMonth(currentDate.value.getMonth() - 1)
    currentDate.value = newDate
}

const nextMonth = () => {
    const newDate = new Date(currentDate.value)
    newDate.setMonth(currentDate.value.getMonth() + 1)
    currentDate.value = newDate
}

const selectDate = (day) => {
    if (day.empty) return
    
    if (!startDate.value || (startDate.value && endDate.value)) {
        // Первая дата
        startDate.value = day.date
        endDate.value = null
    } else {
        // Вторая дата
        if (day.date < startDate.value) {
            endDate.value = new Date(startDate.value)
            startDate.value = day.date
        } else {
            endDate.value = day.date
        }
        
        // Закрываем календарь после выбора второй даты
        setTimeout(() => {
            isOpen.value = false
        }, 200)
    }
}

const clearSelection = () => {
    startDate.value = null
    endDate.value = null
    displayValue.value = ''
}

// Клик вне календаря
const onClickOutside = (event) => {
    const calendar = document.querySelector('.calendar-dropdown')
    const input = document.querySelector('.date-input-wrapper')
    if (calendar && !calendar.contains(event.target) && 
        input && !input.contains(event.target)) {
        isOpen.value = false
    }
}

// Добавляем обработчик клика вне
onMounted(() => {
    document.addEventListener('click', onClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', onClickOutside)
})
</script>

<template>
    <div class="date-picker-wrapper">
        <div class="input-group flex-nowrap shadow-sm date-input-wrapper" @click="toggleCalendar">
            <span class="btn input-group-text rounded-0 border border-0" 
              id="addon-wrapping" 
              style="background-color: #fff;">
            <svg xmlns="http://www.w3.org/2000/svg" 
                 width="14" 
                 height="14" 
                 fill="currentColor" 
                 class="bi bi-search" 
                 viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 
                         1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
            </svg>
        </span>
            <input type="text"
                   class="form-control rounded-0 border border-0 fontsize12px" 
                   :placeholder="placeholder"
                   :value="displayValue"
                   readonly>
        </div>
        
        <!-- Календарь -->
        <div v-if="isOpen" class="calendar-dropdown">
            <!-- Навигация -->
            <div class="calendar-header">
                <button class="nav-btn" @click.stop="prevMonth">
                    <svg width="14" height="14" viewBox="0 0 16 16">
                        <path fill="currentColor" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 
                                                     5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 
                                                     0 0 1 .708 0z"/>
                    </svg>
                </button>
                
                <div class="month-year-select">
                    <select v-model="currentMonth" @click.stop>
                        <option v-for="(month, index) in months" :key="index" :value="index">
                            {{ month }}
                        </option>
                    </select>
                    
                    <select v-model="currentYear" @click.stop>
                        <option v-for="year in yearRange" :key="year" :value="year">
                            {{ year }}
                        </option>
                    </select>
                </div>
                
                <button class="nav-btn" @click.stop="nextMonth">
                    <svg width="14" height="14" viewBox="0 0 16 16">
                        <path fill="currentColor" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 
                                                     0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 
                                                     0 0 1 0-.708z"/>
                    </svg>
                </button>
            </div>
            
            <!-- Дни недели -->
            <div class="weekdays">
                <div v-for="day in weekDays" :key="day" class="weekday">
                    {{ day }}
                </div>
            </div>
            
            <!-- Дни месяца -->
            <div class="days-grid">
                <div v-for="(day, index) in calendarDays" 
                     :key="index"
                     :class="getDayClasses(day)"
                     @click.stop="selectDate(day)">
                    {{ day.number }}
                </div>
            </div>
            
            <!-- Подсказка и кнопка очистки -->
            <div class="calendar-footer">
                <span class="hint">
                    {{ !startDate ? 'Birinchi sanani tanlang' : 
                       !endDate ? 'Oxitgi sanani tanlang' : 
                       'Tanlangan sanalar' }}
                </span>
                <button v-if="startDate || endDate" 
                        class="clear-btn" 
                        @click.stop="clearSelection">
                    Tozalash
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.date-picker-wrapper {
    position: relative;
    width: 100%;
}

/* Стили инпута как в вашем компоненте */
.input-group {
    cursor: pointer;
}

.input-group-text {
    background-color: #fff;
    border-right: none !important;
}

.form-control {
    border-left: none !important;
}

.form-control:focus {
    box-shadow: none;
}

.input-group:focus-within {
    border: 2px solid #86b7fe;
    box-shadow: 0 0 0 0.1rem rgb(143, 178, 227);
}

.input-group:focus-within .input-group-text,
.input-group:focus-within .form-control {
    border-color: transparent;
}

/* Календарь */
.calendar-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 320px;
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    z-index: 1000;
    margin-top: 5px;
    padding: 16px;
}

.calendar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.nav-btn {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #e0e0e0;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    color: #666;
}

.nav-btn:hover {
    background-color: #f5f5f5;
    color: #333;
}

.month-year-select {
    display: flex;
    gap: 8px;
}

.month-year-select select {
    padding: 4px 8px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    font-size: 13px;
    color: #333;
    background: white;
    cursor: pointer;
}

.month-year-select select:hover {
    border-color: #86b7fe;
}

.month-year-select select:focus {
    outline: none;
    border-color: #86b7fe;
    box-shadow: 0 0 0 2px rgba(134, 183, 254, 0.2);
}

.weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px;
    margin-bottom: 8px;
}

.weekday {
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: #90A0B7;
    padding: 8px 0;
}

.days-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px;
}

.day {
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.2s;
}

.day:hover:not(.empty) {
    background-color: #f0f0f0;
}

.day.selected {
    background-color: #0d6efd;
    color: white;
    font-weight: 500;
}

.day.in-range {
    background-color: #e7f1ff;
}

.day.start {
    background-color: #0d6efd;
    color: white;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
}

.day.end {
    background-color: #0d6efd;
    color: white;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
}

.day.empty {
    cursor: default;
    color: #e0e0e0;
}

.calendar-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
}

.hint {
    font-size: 11px;
    color: #90A0B7;
}

.clear-btn {
    padding: 4px 12px;
    font-size: 12px;
    color: #dc3545;
    background: none;
    border: 1px solid #dc3545;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
}

.clear-btn:hover {
    background-color: #dc3545;
    color: white;
}
</style>