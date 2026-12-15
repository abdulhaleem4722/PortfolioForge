import usePortfolio from '../../hooks/usePortfolio'
import FormField from './FormField'

export default function SocialForm() {
  const { data, setSocial } = usePortfolio()
  const { social } = data

  return (
    <section className="p-6 rounded-2xl bg-slate-800/50 border border-slate-800 space-y-4">
      <h2 className="text-lg font-semibold text-white">Social Links</h2>

      <FormField
        label="GitHub"
        value={social.github}
        onChange={(v) => setSocial('github', v)}
        placeholder="https://github.com/username"
      />
      <FormField
        label="LinkedIn"
        value={social.linkedin}
        onChange={(v) => setSocial('linkedin', v)}
        placeholder="https://linkedin.com/in/username"
      />
      <FormField
        label="Twitter / X"
        value={social.twitter}
        onChange={(v) => setSocial('twitter', v)}
        placeholder="https://x.com/username"
      />
    </section>
  )
}