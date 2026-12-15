import PreviewCard from '../components/PreviewCard'
import DownloadButton from '../components/DownloadButton'

export default function Preview() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-4 flex justify-end">
        <DownloadButton />
      </div>
      <PreviewCard />
    </main>
  )
}