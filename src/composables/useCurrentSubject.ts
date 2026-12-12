import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findSubject, findTopic } from '@/content/registry'

/** Subject / topic resolved from the current route params. */
export function useCurrentSubject() {
  const route = useRoute()

  const subject = computed(() => {
    const id = route.params.subjectId
    return typeof id === 'string' ? findSubject(id) : undefined
  })

  const topic = computed(() => {
    const id = route.params.topicId
    return subject.value && typeof id === 'string' ? findTopic(subject.value, id) : undefined
  })

  return { subject, topic }
}
