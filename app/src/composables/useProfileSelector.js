import { ref } from "vue"

export const useProfileSelector = () =>
{
    const items = ref([])
    const currentIndex = ref(-1)


    const handleChange = (event) =>
    {
        if(!event.detail.selected)
        {
            currentIndex.value = -1
        }
        else
        {
            currentIndex.value = Number(event.detail.value)
        }
        console.log(event.detail.value, event.detail.selected)
        // const detail = event?.detail ?? {}
        // const selectedValue = Number(detail.value) ?? -1
        // currentIndex.value = detail.selected ? selectedValue : -1
        // currentIndex.value = -222
    }

    return {items, currentIndex, handleChange}
}