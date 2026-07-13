import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    number: 1,
    smallLabel: "STEP 1",
    label: "YOUR INFO",
  },
  {
    number: 2,
    smallLabel: "STEP 2",
    label: "SELECT PLAN",
  },
  {
    number: 3,
    smallLabel: "STEP 3",
    label: "ADD-ONS",
  },
  {
    number: 4,
    smallLabel: "STEP 4",
    label: "SUMMARY",
  },
];

const PLANS = [
  {
    id: "arcade",
    name: "Arcade",
    monthlyPrice: 9,
    yearlyPrice: 90,
    icon: "arcade",
  },
  {
    id: "advanced",
    name: "Advanced",
    monthlyPrice: 12,
    yearlyPrice: 120,
    icon: "advanced",
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 15,
    yearlyPrice: 150,
    icon: "pro",
  },
];

const ADD_ONS = [
  {
    id: "online-service",
    name: "Online service",
    description: "Access to multiplayer games",
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    id: "larger-storage",
    name: "Larger storage",
    description: "Extra 1TB of cloud save",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    id: "customizable-profile",
    name: "Customizable profile",
    description: "Custom theme on your profile",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
];

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  phone: "",
};

const INITIAL_ADD_ONS = {
  "online-service": true,
  "larger-storage": true,
  "customizable-profile": false,
};

function Sidebar({ currentStep }) {
  const displayedStep = currentStep === 5 ? 4 : currentStep;

  return (
    <aside className="sidebar" aria-label="Subscription progress">
      <ol className="steps-list">
        {STEPS.map((step) => {
          const active = displayedStep === step.number;

          return (
            <li
              key={step.number}
              className={`step-item ${active ? "step-item--active" : ""}`}
              aria-current={active ? "step" : undefined}
            >
              <span className="step-number" aria-hidden="true">
                {step.number}
              </span>

              <span className="step-copy">
                <span className="step-small-label">{step.smallLabel}</span>
                <span className="step-label">{step.label}</span>
              </span>

              <span className="sr-only">
                {step.smallLabel}: {step.label}
                {active ? ", current step" : ""}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="sidebar-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </aside>
  );
}

function StepHeader({ title, description }) {
  return (
    <header className="step-header">
      <h1 tabIndex="-1">{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function InputField({
  id,
  label,
  type = "text",
  value,
  placeholder,
  error,
  autoComplete,
  inputMode,
  onChange,
}) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <div className="field-heading">
        <label htmlFor={id}>{label}</label>

        {error && (
          <span id={errorId} className="field-error" role="alert">
            {error}
          </span>
        )}
      </div>

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={error ? "input-error" : ""}
        onChange={onChange}
      />
    </div>
  );
}

function PersonalInfoStep({
  formData,
  errors,
  onFieldChange,
}) {
  return (
    <div className="step-content">
      <StepHeader
        title="Personal info"
        description="Please provide your name, email address, and phone number."
      />

      <div className="fields-list">
        <InputField
          id="name"
          label="Name"
          value={formData.name}
          placeholder="e.g. Stephen King"
          autoComplete="name"
          error={errors.name}
          onChange={(event) => onFieldChange("name", event.target.value)}
        />

        <InputField
          id="email"
          label="Email Address"
          type="email"
          value={formData.email}
          placeholder="e.g. stephenking@lorem.com"
          autoComplete="email"
          inputMode="email"
          error={errors.email}
          onChange={(event) => onFieldChange("email", event.target.value)}
        />

        <InputField
          id="phone"
          label="Phone Number"
          type="tel"
          value={formData.phone}
          placeholder="e.g. +1 234 567 890"
          autoComplete="tel"
          inputMode="tel"
          error={errors.phone}
          onChange={(event) => onFieldChange("phone", event.target.value)}
        />
      </div>
    </div>
  );
}

function PlanIcon({ type }) {
  if (type === "arcade") {
    return (
      <span className="plan-icon plan-icon--arcade" aria-hidden="true">
        <svg viewBox="0 0 32 32">
          <path d="M12.3 7.4h7.4l.8 4.1 3.6 2.4-1.8 10.7H9.7L7.9 13.9l3.6-2.4.8-4.1Z" />
          <path d="M13.2 7.4V5.2h5.6v2.2M12 16h4M14 14v4M19.5 15.5h.1M21.5 17.5h.1" />
        </svg>
      </span>
    );
  }

  if (type === "advanced") {
    return (
      <span className="plan-icon plan-icon--advanced" aria-hidden="true">
        <svg viewBox="0 0 32 32">
          <path d="M8 12.5h16a5 5 0 0 1 4.8 6.4l-1.2 4a3.2 3.2 0 0 1-5.3 1.4l-2-1.8h-8.6l-2 1.8a3.2 3.2 0 0 1-5.3-1.4l-1.2-4A5 5 0 0 1 8 12.5Z" />
          <path d="M10.5 17.5h4M12.5 15.5v4M21.5 17h.1M24 19h.1" />
        </svg>
      </span>
    );
  }

  return (
    <span className="plan-icon plan-icon--pro" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path d="M7.8 11.5h16.4a5 5 0 0 1 4.7 6.7l-1.6 4.5a3.3 3.3 0 0 1-5.3 1.3l-2.4-2.1h-7.2L10 24a3.3 3.3 0 0 1-5.3-1.3l-1.6-4.5a5 5 0 0 1 4.7-6.7Z" />
        <path d="M10 17h5M12.5 14.5v5M21 16.5h.1M24 19h.1" />
      </svg>
    </span>
  );
}

function PlanCard({
  plan,
  billing,
  selected,
  onSelect,
}) {
  const yearly = billing === "yearly";
  const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
  const suffix = yearly ? "yr" : "mo";

  return (
    <div className="plan-option">
      <input
        className="sr-only"
        id={`plan-${plan.id}`}
        type="radio"
        name="subscription-plan"
        value={plan.id}
        checked={selected}
        onChange={() => onSelect(plan.id)}
      />

      <label
        htmlFor={`plan-${plan.id}`}
        className={`plan-card ${selected ? "plan-card--selected" : ""}`}
      >
        <PlanIcon type={plan.icon} />

        <span className="plan-details">
          <span className="plan-name">{plan.name}</span>
          <span className="plan-price">
            ${price}/{suffix}
          </span>

          {yearly && (
            <span className="plan-offer">2 months free</span>
          )}
        </span>
      </label>
    </div>
  );
}

function BillingToggle({ billing, onChange }) {
  const yearly = billing === "yearly";

  return (
    <div className="billing-toggle" aria-label="Billing frequency">
      <button
        id="billing-monthly-label"
        type="button"
        className={`billing-label ${!yearly ? "billing-label--active" : ""}`}
        onClick={() => onChange("monthly")}
      >
        Monthly
      </button>

      <button
        type="button"
        className="switch"
        role="switch"
        aria-checked={yearly}
        aria-labelledby="billing-monthly-label billing-yearly-label"
        onClick={() => onChange(yearly ? "monthly" : "yearly")}
      >
        <span className="switch-knob" />
      </button>

      <button
        id="billing-yearly-label"
        type="button"
        className={`billing-label ${yearly ? "billing-label--active" : ""}`}
        onClick={() => onChange("yearly")}
      >
        Yearly
      </button>
    </div>
  );
}

function SelectPlanStep({
  selectedPlan,
  billing,
  onPlanChange,
  onBillingChange,
}) {
  return (
    <div className="step-content">
      <StepHeader
        title="Select your plan"
        description="You have the option of monthly or yearly billing."
      />

      <fieldset className="plans-fieldset">
        <legend className="sr-only">Choose your subscription plan</legend>

        <div className="plans-grid">
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billing={billing}
              selected={selectedPlan === plan.id}
              onSelect={onPlanChange}
            />
          ))}
        </div>
      </fieldset>

      <BillingToggle
        billing={billing}
        onChange={onBillingChange}
      />
    </div>
  );
}

function AddOnCard({
  addOn,
  billing,
  selected,
  onToggle,
}) {
  const yearly = billing === "yearly";
  const price = yearly
    ? addOn.yearlyPrice
    : addOn.monthlyPrice;
  const suffix = yearly ? "yr" : "mo";

  return (
    <div className="addon-option">
      <input
        className="sr-only addon-native-input"
        id={`addon-${addOn.id}`}
        type="checkbox"
        checked={selected}
        onChange={() => onToggle(addOn.id)}
      />

      <label
        htmlFor={`addon-${addOn.id}`}
        className={`addon-card ${selected ? "addon-card--selected" : ""}`}
      >
        <span
          className={`custom-checkbox ${selected ? "custom-checkbox--checked" : ""}`}
          aria-hidden="true"
        >
          {selected && (
            <svg viewBox="0 0 12 10">
              <path d="m1 5 3 3 7-7" />
            </svg>
          )}
        </span>

        <span className="addon-details">
          <span className="addon-name">{addOn.name}</span>
          <span className="addon-description">
            {addOn.description}
          </span>
        </span>

        <span className="addon-price">
          +${price}/{suffix}
        </span>
      </label>
    </div>
  );
}

function AddOnsStep({
  billing,
  selectedAddOns,
  onToggle,
}) {
  return (
    <div className="step-content">
      <StepHeader
        title="Pick add-ons"
        description="Add-ons help enhance your gaming experience."
      />

      <fieldset className="addons-fieldset">
        <legend className="sr-only">
          Choose optional subscription add-ons
        </legend>

        <div className="addons-list">
          {ADD_ONS.map((addOn) => (
            <AddOnCard
              key={addOn.id}
              addOn={addOn}
              billing={billing}
              selected={selectedAddOns[addOn.id]}
              onToggle={onToggle}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function SummaryStep({
  selectedPlan,
  billing,
  selectedAddOns,
  onChangePlan,
}) {
  const yearly = billing === "yearly";

  const selectedPlanData =
    PLANS.find((plan) => plan.id === selectedPlan) ?? PLANS[0];

  const activeAddOns = ADD_ONS.filter(
    (addOn) => selectedAddOns[addOn.id]
  );

  const planPrice = yearly
    ? selectedPlanData.yearlyPrice
    : selectedPlanData.monthlyPrice;

  const addOnsTotal = activeAddOns.reduce((total, addOn) => {
    return total + (yearly ? addOn.yearlyPrice : addOn.monthlyPrice);
  }, 0);

  const total = planPrice + addOnsTotal;
  const suffix = yearly ? "yr" : "mo";
  const period = yearly ? "Yearly" : "Monthly";
  const totalPeriod = yearly ? "year" : "month";

  return (
    <div className="step-content">
      <StepHeader
        title="Finishing up"
        description="Double-check everything looks OK before confirming."
      />

      <div className="summary-box">
        <div className="summary-plan-row">
          <div>
            <h2>
              {selectedPlanData.name} ({period})
            </h2>

            <button
              type="button"
              className="change-button"
              onClick={onChangePlan}
            >
              Change
            </button>
          </div>

          <strong>
            ${planPrice}/{suffix}
          </strong>
        </div>

        {activeAddOns.length > 0 && (
          <div className="summary-addons">
            {activeAddOns.map((addOn) => {
              const price = yearly
                ? addOn.yearlyPrice
                : addOn.monthlyPrice;

              return (
                <div className="summary-addon-row" key={addOn.id}>
                  <span>{addOn.name}</span>
                  <strong>
                    +${price}/{suffix}
                  </strong>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="summary-total">
        <span>Total (per {totalPeriod})</span>
        <strong>
          +${total}/{suffix}
        </strong>
      </div>
    </div>
  );
}

function ThankYouIcon() {
  return (
    <div className="thank-you-icon" aria-hidden="true">
      <svg viewBox="0 0 80 80">
        <defs>
          <clipPath id="thank-you-clip">
            <circle cx="40" cy="40" r="40" />
          </clipPath>
        </defs>

        <circle cx="40" cy="40" r="40" fill="#F9818E" />

        <path
          clipPath="url(#thank-you-clip)"
          d="M45 41 82 63v25H42L22 58l23-17Z"
          fill="#E96170"
        />

        <circle cx="40" cy="40" r="21" fill="#FFFFFF" />

        <path
          d="m30 40 7 7 14-14"
          fill="none"
          stroke="#E96170"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function ThankYouStep() {
  return (
    <div className="thank-you">
      <ThankYouIcon />

      <h1 tabIndex="-1">Thank you!</h1>

      <p>
        Thanks for confirming your subscription! We hope you have fun
        using our platform. If you ever need support, please feel free
        to email us at support@loremgaming.com.
      </p>
    </div>
  );
}

function FormActions({
  currentStep,
  onBack,
}) {
  return (
    <footer
      className={`actions ${currentStep === 1 ? "actions--first-step" : ""}`}
    >
      {currentStep > 1 && (
        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          Go Back
        </button>
      )}

      <button
        type="submit"
        className={`next-button ${
          currentStep === 4 ? "next-button--confirm" : ""
        }`}
      >
        {currentStep === 4 ? "Confirm" : "Next Step"}
      </button>
    </footer>
  );
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [selectedPlan, setSelectedPlan] = useState("arcade");
  const [billing, setBilling] = useState("monthly");
  const [selectedAddOns, setSelectedAddOns] =
    useState(INITIAL_ADD_ONS);
  const wizardRef = useRef(null);
  const previousStepRef = useRef(currentStep);

  const isComplete = currentStep === 5;

  useEffect(() => {
    if (previousStepRef.current === currentStep) {
      return;
    }

    previousStepRef.current = currentStep;
    wizardRef.current?.querySelector("h1")?.focus();
  }, [currentStep]);

  const stepContent = (() => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            formData={formData}
            errors={errors}
            onFieldChange={handleFieldChange}
          />
        );

      case 2:
        return (
          <SelectPlanStep
            selectedPlan={selectedPlan}
            billing={billing}
            onPlanChange={setSelectedPlan}
            onBillingChange={setBilling}
          />
        );

      case 3:
        return (
          <AddOnsStep
            billing={billing}
            selectedAddOns={selectedAddOns}
            onToggle={handleAddOnToggle}
          />
        );

      case 4:
        return (
          <SummaryStep
            selectedPlan={selectedPlan}
            billing={billing}
            selectedAddOns={selectedAddOns}
            onChangePlan={() => setCurrentStep(2)}
          />
        );

      default:
        return <ThankYouStep />;
    }
  })();

  function handleFieldChange(field, value) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [field]: "",
      }));
    }
  }

  function handleAddOnToggle(addOnId) {
    setSelectedAddOns((currentAddOns) => ({
      ...currentAddOns,
      [addOnId]: !currentAddOns[addOnId],
    }));
  }

  function validatePersonalInformation() {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      nextErrors.name = "This field is required";
    }

    if (!trimmedEmail) {
      nextErrors.email = "This field is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(trimmedEmail)
    ) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!trimmedPhone) {
      nextErrors.phone = "This field is required";
    } else if (
      !/^[+]?[\d\s().-]{7,20}$/.test(trimmedPhone)
    ) {
      nextErrors.phone = "Enter a valid phone number";
    }

    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (currentStep === 1 && !validatePersonalInformation()) {
      return;
    }

    if (currentStep < 4) {
      setCurrentStep((step) => step + 1);
      return;
    }

    setCurrentStep(5);
  }

  function handleBack() {
    setCurrentStep((step) => Math.max(1, step - 1));
  }

  return (
    <>
      <style>{styles}</style>

      <div className={`app ${isComplete ? "app--complete" : ""}`}>
        <main ref={wizardRef} className="wizard-shell">
          <Sidebar currentStep={currentStep} />

          {isComplete ? (
            <section className="wizard-main">
              <div className="content-card content-card--complete">
                {stepContent}
              </div>
            </section>
          ) : (
            <form
              className="wizard-main"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="content-card">{stepContent}</div>

              <FormActions
                currentStep={currentStep}
                onBack={handleBack}
              />
            </form>
          )}
        </main>
      </div>
    </>
  );
}

const styles = `
  @font-face {
    font-family: "Ubuntu";
    src: url("./assets/fonts/Ubuntu-Regular.ttf") format("truetype");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: "Ubuntu";
    src: url("./assets/fonts/Ubuntu-Medium.ttf") format("truetype");
    font-style: normal;
    font-weight: 500 600;
    font-display: swap;
  }

  @font-face {
    font-family: "Ubuntu";
    src: url("./assets/fonts/Ubuntu-Bold.ttf") format("truetype");
    font-style: normal;
    font-weight: 700;
    font-display: swap;
  }

  :root {
    --marine-blue: #02295a;
    --purplish-blue: #473dff;
    --pastel-blue: #adbeff;
    --light-blue: #bfe2fd;
    --strawberry-red: #ed3548;

    --cool-gray: #9699ab;
    --light-gray: #d6d9e6;
    --magnolia: #f0f6ff;
    --alabaster: #fafbff;
    --white: #ffffff;

    --desktop-radius: 16px;
    --mobile-radius: 10px;
  }

  * {
    box-sizing: border-box;
  }

  html {
    min-width: 320px;
    background: var(--magnolia);
  }

  body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;
    color: var(--marine-blue);
    background: var(--magnolia);
    font-family:
      Ubuntu,
      Inter,
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  button,
  input {
    font: inherit;
  }

  button {
    color: inherit;
  }

  button,
  label {
    -webkit-tap-highlight-color: transparent;
  }

  button:focus-visible,
  input:focus-visible {
    outline: 3px solid rgba(71, 61, 255, 0.28);
    outline-offset: 3px;
  }

  .plan-option:has(input:focus-visible) .plan-card,
  .addon-option:has(input:focus-visible) .addon-card {
    outline: 3px solid rgba(71, 61, 255, 0.28);
    outline-offset: 3px;
  }

  .sr-only {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0, 0, 0, 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
  }

  .app {
    min-height: 100svh;
    display: grid;
    place-items: center;
    padding: 32px;
  }

  .wizard-shell {
    width: min(940px, 100%);
    min-height: 600px;
    display: grid;
    grid-template-columns: 274px minmax(0, 1fr);
    gap: 0;
    padding: 16px;
    overflow: hidden;
    background: var(--white);
    border-radius: var(--desktop-radius);
    box-shadow:
      0 24px 50px rgba(2, 41, 90, 0.08),
      0 10px 20px rgba(2, 41, 90, 0.04);
  }

  .sidebar {
    position: relative;
    min-height: 568px;
    padding: 40px 32px;
    overflow: hidden;
    border-radius: 10px;
    color: var(--white);
    isolation: isolate;
    background:
      radial-gradient(
        circle at -4% 84%,
        #ffaf7e 0 13%,
        transparent 13.5%
      ),
      radial-gradient(
        ellipse at 12% 82%,
        #6259ff 0 26%,
        transparent 26.5%
      ),
      radial-gradient(
        ellipse at 110% 105%,
        #f9818e 0 30%,
        transparent 30.5%
      ),
      linear-gradient(180deg, #483eff 0%, #473dff 100%);
  }

  .sidebar::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -35px;
    bottom: -98px;
    width: 215px;
    height: 315px;
    border-radius: 54% 46% 51% 49%;
    background: #6259ff;
    transform: rotate(-32deg);
  }

  .sidebar::after {
    content: "";
    position: absolute;
    z-index: -1;
    right: -94px;
    bottom: -100px;
    width: 230px;
    height: 250px;
    border-radius: 50%;
    background: #f9818e;
  }

  .steps-list {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 30px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .step-item {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .step-number {
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    display: grid;
    place-items: center;
    border: 1px solid var(--white);
    border-radius: 50%;
    color: var(--white);
    font-size: 14px;
    font-weight: 600;
  }

  .step-item--active .step-number {
    color: var(--marine-blue);
    background: var(--light-blue);
    border-color: var(--light-blue);
  }

  .step-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
    line-height: 1;
  }

  .step-small-label {
    color: rgba(255, 255, 255, 0.65);
    font-size: 12px;
    font-weight: 400;
  }

  .step-label {
    color: var(--white);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .sidebar-mark {
    position: absolute;
    z-index: 3;
    right: 64px;
    bottom: 72px;
    width: 54px;
    height: 54px;
  }

  .sidebar-mark span {
    position: absolute;
    width: 6px;
    height: 22px;
    border-radius: 999px;
    background: var(--white);
  }

  .sidebar-mark span:nth-child(1) {
    left: 2px;
    top: 2px;
    transform: rotate(43deg);
  }

  .sidebar-mark span:nth-child(2) {
    left: 24px;
    top: 28px;
    transform: rotate(24deg);
  }

  .sidebar-mark span:nth-child(3) {
    right: 1px;
    top: 5px;
    transform: rotate(-49deg);
  }

  .wizard-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    background: var(--white);
  }

  .content-card {
    width: min(450px, calc(100% - 48px));
    flex: 1;
    margin: 0 auto;
    padding-top: 40px;
  }

  .step-content {
    width: 100%;
  }

  .step-header {
    margin-bottom: 38px;
  }

  .step-header h1 {
    margin: 0;
    color: var(--marine-blue);
    font-size: clamp(28px, 3vw, 32px);
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.7px;
  }

  .step-header h1:focus {
    outline: none;
  }

  .step-header p {
    margin: 10px 0 0;
    color: var(--cool-gray);
    font-size: 16px;
    line-height: 1.5;
  }

  .fields-list {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .field-heading {
    min-height: 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .field-heading label {
    color: var(--marine-blue);
    font-size: 14px;
    font-weight: 500;
  }

  .field-error {
    color: var(--strawberry-red);
    font-size: 13px;
    font-weight: 700;
    text-align: right;
  }

  .form-field input {
    width: 100%;
    height: 48px;
    padding: 0 16px;
    color: var(--marine-blue);
    background: var(--white);
    border: 1px solid var(--light-gray);
    border-radius: 8px;
    outline: none;
    font-size: 16px;
    font-weight: 600;
    transition:
      border-color 160ms ease,
      box-shadow 160ms ease;
  }

  .form-field input::placeholder {
    color: var(--cool-gray);
    opacity: 1;
    font-weight: 500;
  }

  .form-field input:hover {
    border-color: var(--purplish-blue);
  }

  .form-field input:focus {
    border-color: var(--purplish-blue);
    box-shadow: 0 0 0 3px rgba(71, 61, 255, 0.1);
  }

  .form-field input.input-error {
    border-color: var(--strawberry-red);
  }

  .plans-fieldset,
  .addons-fieldset {
    min-width: 0;
    padding: 0;
    margin: 0;
    border: 0;
  }

  .plans-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .plan-option {
    min-width: 0;
  }

  .plan-card {
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    padding: 20px 16px 16px;
    cursor: pointer;
    background: var(--white);
    border: 1px solid var(--light-gray);
    border-radius: 8px;
    transition:
      border-color 160ms ease,
      background-color 160ms ease,
      transform 160ms ease;
  }

  .plan-card:hover {
    border-color: var(--purplish-blue);
    transform: translateY(-1px);
  }

  .plan-card--selected {
    background: var(--alabaster);
    border-color: var(--purplish-blue);
  }

  .plan-icon {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    flex: 0 0 40px;
    border-radius: 50%;
  }

  .plan-icon svg {
    width: 25px;
    height: 25px;
    fill: none;
    stroke: var(--white);
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .plan-icon--arcade {
    background: #ffaf7e;
  }

  .plan-icon--advanced {
    background: #f9818e;
  }

  .plan-icon--pro {
    background: var(--purplish-blue);
  }

  .plan-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .plan-name {
    color: var(--marine-blue);
    font-size: 16px;
    font-weight: 700;
  }

  .plan-price {
    margin-top: 5px;
    color: var(--cool-gray);
    font-size: 14px;
  }

  .plan-offer {
    margin-top: 7px;
    color: var(--marine-blue);
    font-size: 12px;
    line-height: 1.25;
  }

  .billing-toggle {
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 22px;
    margin-top: 32px;
    padding: 8px 16px;
    background: var(--alabaster);
    border-radius: 8px;
  }

  .billing-label {
    padding: 4px;
    cursor: pointer;
    color: var(--cool-gray);
    background: transparent;
    border: 0;
    font-size: 14px;
    font-weight: 700;
  }

  .billing-label--active {
    color: var(--marine-blue);
  }

  .switch {
    position: relative;
    width: 38px;
    height: 20px;
    flex: 0 0 38px;
    padding: 0;
    cursor: pointer;
    background: var(--marine-blue);
    border: 0;
    border-radius: 999px;
  }

  .switch-knob {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--white);
    transition: transform 180ms ease;
  }

  .switch[aria-checked="true"] .switch-knob {
    transform: translateX(18px);
  }

  .addons-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .addon-card {
    min-height: 80px;
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr) auto;
    align-items: center;
    gap: 20px;
    padding: 14px 22px;
    cursor: pointer;
    background: var(--white);
    border: 1px solid var(--light-gray);
    border-radius: 8px;
    transition:
      border-color 160ms ease,
      background-color 160ms ease;
  }

  .addon-card:hover {
    border-color: var(--purplish-blue);
  }

  .addon-card--selected {
    background: var(--alabaster);
    border-color: var(--purplish-blue);
  }

  .custom-checkbox {
    width: 20px;
    height: 20px;
    display: grid;
    place-items: center;
    background: var(--white);
    border: 1px solid var(--light-gray);
    border-radius: 4px;
  }

  .custom-checkbox--checked {
    background: var(--purplish-blue);
    border-color: var(--purplish-blue);
  }

  .custom-checkbox svg {
    width: 12px;
    height: 10px;
    fill: none;
    stroke: var(--white);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .addon-details {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .addon-name {
    color: var(--marine-blue);
    font-size: 15px;
    font-weight: 700;
  }

  .addon-description {
    overflow: hidden;
    color: var(--cool-gray);
    font-size: 14px;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .addon-price {
    color: var(--purplish-blue);
    font-size: 14px;
    white-space: nowrap;
  }

  .summary-box {
    padding: 22px 24px;
    background: var(--alabaster);
    border-radius: 8px;
  }

  .summary-plan-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .summary-plan-row h2 {
    margin: 0 0 4px;
    color: var(--marine-blue);
    font-size: 16px;
    line-height: 1.3;
  }

  .summary-plan-row strong {
    color: var(--marine-blue);
    font-size: 16px;
    white-space: nowrap;
  }

  .change-button {
    padding: 0;
    cursor: pointer;
    color: var(--cool-gray);
    background: transparent;
    border: 0;
    border-bottom: 1px solid currentColor;
    font-size: 14px;
    line-height: 1.1;
  }

  .change-button:hover {
    color: var(--purplish-blue);
  }

  .summary-addons {
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-top: 24px;
    padding-top: 18px;
    border-top: 1px solid var(--light-gray);
  }

  .summary-addon-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }

  .summary-addon-row span {
    color: var(--cool-gray);
    font-size: 14px;
  }

  .summary-addon-row strong {
    color: var(--marine-blue);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }

  .summary-total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 24px;
  }

  .summary-total span {
    color: var(--cool-gray);
    font-size: 14px;
  }

  .summary-total strong {
    color: var(--purplish-blue);
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
  }

  .actions {
    width: min(450px, calc(100% - 48px));
    min-height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin: auto auto 16px;
  }

  .actions--first-step {
    justify-content: flex-end;
  }

  .back-button,
  .next-button {
    min-height: 48px;
    cursor: pointer;
    border: 0;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    transition:
      color 160ms ease,
      background-color 160ms ease,
      transform 160ms ease;
  }

  .back-button {
    padding: 0;
    color: var(--cool-gray);
    background: transparent;
  }

  .back-button:hover {
    color: var(--marine-blue);
  }

  .next-button {
    min-width: 123px;
    padding: 0 20px;
    color: var(--white);
    background: var(--marine-blue);
  }

  .next-button:hover {
    background: #164a8a;
  }

  .next-button--confirm {
    background: var(--purplish-blue);
  }

  .next-button--confirm:hover {
    background: #938cff;
  }

  .next-button:active {
    transform: translateY(1px);
  }

  .content-card--complete {
    display: grid;
    place-items: center;
    padding-top: 0;
  }

  .thank-you {
    max-width: 460px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: auto;
    text-align: center;
  }

  .thank-you-icon {
    width: 80px;
    height: 80px;
    margin-bottom: 30px;
  }

  .thank-you-icon svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .thank-you h1 {
    margin: 0;
    color: var(--marine-blue);
    font-size: 32px;
    line-height: 1.2;
  }

  .thank-you p {
    margin: 16px 0 0;
    color: var(--cool-gray);
    font-size: 16px;
    line-height: 1.55;
  }

  @media (max-width: 760px) {
    .app {
      display: block;
      min-height: 100svh;
      padding: 0 0 96px;
    }

    .app--complete {
      padding-bottom: 0;
    }

    .wizard-shell {
      width: 100%;
      min-height: 100svh;
      display: block;
      padding: 0;
      overflow: visible;
      background: transparent;
      border-radius: 0;
      box-shadow: none;
    }

    .sidebar {
      width: 100%;
      min-height: 172px;
      height: 172px;
      padding: 32px 20px;
      border-radius: 0;
      background:
        radial-gradient(
          circle at -4% 100%,
          #ffaf7e 0 20%,
          transparent 20.5%
        ),
        radial-gradient(
          ellipse at 106% 106%,
          #f9818e 0 28%,
          transparent 28.5%
        ),
        linear-gradient(100deg, #6259ff 0%, #473dff 70%);
    }

    .sidebar::before {
      left: -76px;
      bottom: -158px;
      width: 240px;
      height: 290px;
      transform: rotate(-42deg);
    }

    .sidebar::after {
      right: -105px;
      bottom: -172px;
      width: 270px;
      height: 280px;
    }

    .steps-list {
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }

    .step-item {
      gap: 0;
    }

    .step-copy {
      display: none;
    }

    .step-number {
      width: 34px;
      height: 34px;
      flex-basis: 34px;
    }

    .sidebar-mark {
      top: 115px;
      right: auto;
      bottom: auto;
      left: 50%;
      width: 32px;
      height: 30px;
      transform: translateX(-50%);
    }

    .sidebar-mark span {
      width: 4px;
      height: 15px;
    }

    .sidebar-mark span:nth-child(1) {
      left: 2px;
      top: 2px;
    }

    .sidebar-mark span:nth-child(2) {
      left: 14px;
      top: 16px;
    }

    .sidebar-mark span:nth-child(3) {
      right: 0;
      top: 3px;
    }

    .wizard-main {
      min-height: calc(100svh - 172px);
      background: transparent;
    }

    .content-card {
      position: relative;
      z-index: 3;
      width: auto;
      flex: 0 0 auto;
      margin: -73px 16px 0;
      padding: 31px 24px 32px;
      background: var(--white);
      border-radius: var(--mobile-radius);
      box-shadow: 0 18px 35px rgba(2, 41, 90, 0.08);
    }

    .step-header {
      margin-bottom: 24px;
    }

    .step-header h1 {
      font-size: 24px;
      letter-spacing: -0.4px;
    }

    .step-header p {
      margin-top: 9px;
      font-size: 16px;
      line-height: 1.5;
    }

    .fields-list {
      gap: 16px;
    }

    .form-field {
      gap: 4px;
    }

    .field-heading {
      min-height: 17px;
    }

    .field-heading label,
    .field-error {
      font-size: 12px;
    }

    .form-field input {
      height: 40px;
      padding: 0 15px;
      border-radius: 4px;
      font-size: 15px;
    }

    .plans-grid {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .plan-card {
      min-height: 76px;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      gap: 14px;
      padding: 14px 16px;
    }

    .plan-card:hover {
      transform: none;
    }

    .plan-icon {
      width: 40px;
      height: 40px;
      flex-basis: 40px;
    }

    .plan-price {
      margin-top: 3px;
    }

    .plan-offer {
      margin-top: 5px;
    }

    .billing-toggle {
      min-height: 48px;
      gap: 18px;
      margin-top: 24px;
    }

    .addons-list {
      gap: 12px;
    }

    .addon-card {
      min-height: 62px;
      grid-template-columns: 20px minmax(0, 1fr) auto;
      gap: 16px;
      padding: 12px 14px;
    }

    .addon-details {
      gap: 2px;
    }

    .addon-name {
      font-size: 14px;
    }

    .addon-description {
      font-size: 12px;
    }

    .addon-price {
      font-size: 12px;
    }

    .summary-box {
      padding: 20px 16px;
    }

    .summary-plan-row h2 {
      font-size: 14px;
    }

    .summary-plan-row strong {
      font-size: 14px;
    }

    .summary-addons {
      gap: 16px;
      margin-top: 20px;
      padding-top: 16px;
    }

    .summary-total {
      padding: 24px 16px 0;
    }

    .summary-total strong {
      font-size: 17px;
    }

    .actions {
      position: fixed;
      z-index: 20;
      right: 0;
      bottom: 0;
      left: 0;
      width: 100%;
      min-height: 80px;
      margin: 0;
      padding: 16px;
      background: var(--white);
      box-shadow: 0 -8px 24px rgba(2, 41, 90, 0.04);
    }

    .back-button,
    .next-button {
      min-height: 40px;
      border-radius: 4px;
      font-size: 14px;
    }

    .next-button {
      min-width: 97px;
      padding: 0 16px;
    }

    .content-card--complete {
      min-height: 400px;
      display: grid;
      place-items: center;
      padding: 32px 24px;
    }

    .thank-you-icon {
      width: 56px;
      height: 56px;
      margin-bottom: 24px;
    }

    .thank-you h1 {
      font-size: 24px;
    }

    .thank-you p {
      margin-top: 12px;
      font-size: 16px;
      line-height: 1.55;
    }
  }

  @media (max-width: 360px) {
    .content-card {
      margin-right: 12px;
      margin-left: 12px;
      padding-right: 18px;
      padding-left: 18px;
    }

    .addon-card {
      gap: 10px;
      padding-right: 10px;
      padding-left: 10px;
    }

    .addon-name {
      font-size: 13px;
    }

    .addon-price {
      font-size: 11px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }

  @supports not (min-height: 100svh) {
    .app,
    .wizard-shell {
      min-height: 100vh;
    }
  }
`;
