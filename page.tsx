
import AppointmentForm from "./AppointmentForm";

export default function AppointmentPage() {
  return (
    <main className="min-h-screen bg-[#F7FAFC] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-[#124B7A]">
            Book Your Appointment
          </h1>

          <p className="mt-4 text-gray-600">
            Contact Apex Hospital to book your appointment.
          </p>
        </div>

        <AppointmentForm />
      </div>
    </main>
  );
}
