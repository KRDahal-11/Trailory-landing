import './PhoneMockup.css'

export default function PhoneMockup({ children, label, sublabel }) {
  return (
    <div className="phone-mockup">
      <div className="phone-mockup__frame">
        <div className="phone-mockup__notch" />
        <div className="phone-mockup__screen">
          {children}
        </div>
      </div>
      {label && <div className="phone-mockup__label">{label}</div>}
      {sublabel && <div className="phone-mockup__sublabel">{sublabel}</div>}
    </div>
  )
}
