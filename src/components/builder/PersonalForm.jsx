import usePortfolio from '../../hooks/usePortfolio'
import FormField from './FormField'
import PhotoUpload from './PhotoUpload'

export default function PersonalForm() {
  const { data, setPersonal, setAbout } = usePortfolio()
  const { personal } = data

  return (
    <section className="p-6 rounded-2xl bgbg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Personal Info</h2>
      <PhotoUpload />

      <FormField
        label="Full Name"
        value={personal.name}
        onChange={(v) => setPersonal('name', v)}
        placeholder="Abdul Haleem"
      />
      <FormField
        label="Title / Role"
        value={personal.title}
        onChange={(v) => setPersonal('title', v)}
       placeholder="Full Stack Developer, UI Designer"
      />
      <FormField
        label="Email"
        type="email"
        value={personal.email}
        onChange={(v) => setPersonal('email', v)}
        placeholder="you@example.com"
      />
      <FormField
        label="Location"
        value={personal.location}
        onChange={(v) => setPersonal('location', v)}
        placeholder="Hyderabad, Pakistan"
      />
      <FormField
        label="About Me"
        textarea
        value={data.about}
        onChange={setAbout}
        placeholder="Write a short professional summary about yourself..."
      />
    </section>
  )
}