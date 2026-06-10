function normalizeVideoDetails(data) {
  if (!data || typeof data !== 'object') throw new Error('Invalid video details')
  const video = data.video || data
  const title = video.title || video.video_title || null
  const description = video.description || video.video_desc || null
  const sources = video.sources || video.playlist || (video.streaming && video.streaming.sources) || []
  const mainSource = Array.isArray(sources) && sources.length ? sources[0] : (video.url || video.video_url || null)
  const duration = video.duration || video.length || null
  const thumbnails = video.thumbnails || video.thumb || null
  const captions = video.captions || video.subtitles || null
  const accessDenied = video.error === 'not_allowed' || video.status === 'locked' || video.access === false
  return { title, description, mainSource, duration, thumbnails, captions, accessDenied, raw: video }
}

function handleFetchVideoDetailsResponse(details) {
  try {
    return normalizeVideoDetails(details)
  } catch (err) {
    return { error: err.message, raw: details }
  }
}

// Example usage (with `fetchVideoDetailsById` result):
// fetchVideoDetailsById(params).then(responseData => {
//   // responseData should be the value returned by the bundle function (already `response.data.data`)
//   const normalized = handleFetchVideoDetailsResponse(responseData)
//   console.log('Normalized video:', normalized)
// })

module.exports = { handleFetchVideoDetailsResponse, normalizeVideoDetails }
