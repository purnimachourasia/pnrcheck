import React, { useState } from "react";
import "./App.css";

function App() {
  const [pnr, setPnr] = useState("");
  const [mode, setMode] = useState("train"); // train or flight
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [showModal, setShowModal] = useState(false); // NEW state for modal

  const API_KEY = "56ca003165eea1ea2f50aabb5c0c67fa"; // flight API key

  const fetchPNRStatus = async () => {
    if (!pnr) {
      setError("Please enter a valid PNR/Flight number");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      let result;

      if (mode === "train") {
        const res = await fetch(
          `https://68afceed3b8db1ae9c01ab4b.mockapi.io/pnrchecker/Users?pnr=${pnr}`
        );

        const json = await res.json();
        if (!json.length) throw new Error("PNR not found");

        result = {
          type: "train",
          pnr: json[0].pnr,
          train: json[0].train,
          status: json[0].status,
          passenger: json[0].passenger,
          coach: json[0].coach,
          seat: json[0].seat,
        };
      } else {
        const res = await fetch(
          `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_number=${pnr}`
        );
        const json = await res.json();

        if (!json.data || json.data.length === 0)
          throw new Error("Flight not found");

        const flight = json.data[0];

        result = {
          type: "flight",
          pnr: pnr,
          airline: flight.airline?.name,
          flightNumber: flight.flight?.iata,
          departure: flight.departure?.airport,
          arrival: flight.arrival?.airport,
          departureTime:
            flight.departure?.estimated ||
            flight.departure?.scheduled ||
            flight.departure?.actual ||
            "N/A",
          arrivalTime:
            flight.arrival?.estimated ||
            flight.arrival?.scheduled ||
            flight.arrival?.actual ||
            "N/A",
          status: flight.flight_status,
        };
      }

      setData(result);
      setShowModal(true); // open modal after fetch
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Blur the background when modal is open */}
      <div className={`App ${showModal ? "blurred" : ""}`}>
        <h1>PNR Status Checker</h1>

        {/* Mode Switch */}
        <div className="mode">
          <button
            className={mode === "train" ? "active" : ""}
            onClick={() => setMode("train")}
          >
            Train
          </button>
          <button
            className={mode === "flight" ? "active" : ""}
            onClick={() => setMode("flight")}
          >
            Flight
          </button>
        </div>

        <div className="input-container">
          <input
            type="text"
            placeholder={
              mode === "train"
                ? "Enter 10 Digit Train PNR Number"
                : "Enter Flight No (e.g., EK215)"
            }
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
          />
          <button onClick={fetchPNRStatus}>Check Status</button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
      </div>
 <div className="info-section">
        {" "}
        {mode === "train" && (
          <>
            {" "}
            <h2>Check PNR status on festivals</h2>{" "}
            <p>
              {" "}
              During festivals rush like Holi, Durga pooja, Diwali, Chhath, Eid,
              Christmas, you can explore ConfirmTkt same train alternates
              feature to find confirm ticket to your destination. After which
              you can instantly book and check the <strong>
                PNR STATUS
              </strong>{" "}
              on Confirmtkt App or Website. <br /> We have upgraded our servers
              to handle the festival rush. So that our users can check their{" "}
              <strong>PNR status</strong> fast and seamless.{" "}
            </p>{" "}
            <hr /> <h2>What is PNR?</h2>{" "}
            <p>
              {" "}
              PNR is short name for <strong>Passenger Name Record</strong>. It
              is a record in the database of Indian Railways against which the
              journey details for a passenger, or a group of passengers are
              stored. <br /> Centre for Railway Information Systems (CRIS) also
              maintains information like current PNR status, seat availability
              for the next 60 days and static enquiries like Train Between
              Important Stations, Reservation Rules, Refund, etc. <br /> When a
              reserved railway ticket is booked for a train, all the details are
              stored in a centralized database. These details are associated
              with a unique 10-digit number called PNR. It includes passenger
              details (name, age, gender), booking status, and current status of
              the ticket (Confirmed / Waitlist / RAC). <br /> The current status
              of such a waitlist (W/L) ticket changes whenever seats are freed
              due to cancellation. This is generally known as PNR status.{" "}
            </p>{" "}
            <hr /> <h2>Modes of PNR enquiry and how does it work?</h2>{" "}
            <p>
              {" "}
              You must be wondering what’s the mechanics behind a PNR enquiry;
              what are all the modes to enquire PNR and how does it work across
              channels. Well, here is all you need to know about it. In this
              era, you need not physically visit a railway station to make an
              enquiry to know the status of your ticket. You can very much do it
              using modern enquiry modes such as smartphone applications, web
              portals, via SMS, and final reservation charts of course. Now, the
              HOW part of it - when you buy a ticket using IRCTC portal or over
              the counter or via any third-party ticketing platform for that
              matter, a 10-digit number is generated. This number stores all the
              information about your train journey at CRIS (Centre Of Railway
              Information Systems), a database meant for storing passenger
              details. When you make an online PNR status enquiry, this number
              fetches the live PNR status from the database. You can reserve up
              to 6 seats in a single transaction and the online PNR status is
              going to show the reservation details of 6 of them. You may carry
              out another transaction to book tickets beyond six, if need be. An
              SMS service was launched initially by IRCTC to get live PNR status
              on your mobile. To avail this service all you have to do is, send
              a message to the service number in the following format: PNR space
              "Your PNR Number".{" "}
            </p>{" "}
            <hr /> <h2>Understanding IRCTC PNR Status Abbreviations</h2>{" "}
            <p>
              {" "}
              The abbreviations found on a PNR number status page or on a ticket
              could read alien and you might wonder what do these terms mean?
              Here is help. Here’s a list of some abbreviated terms, their
              meaning and full forms that they stand for: CNF – If you read this
              on your live PNR status, you’ve got a ‘Confirmed’ ticket RAC –
              ‘Reservation Against Cancellation’ meaning that you are likely to
              get reservation in case someone cancels to travel. You can board
              the train though WL – ‘Waiting List’ meaning that you’re lined up
              to get a confirmed ticket only if one decides to cancel their
              booking. If the chart has been prepared and your IRCTC PNR status
              still says WL, you cannot board the train. There are other types
              of waiting lists as well including GNWL (General Waitlist), TQWL
              (Tatkal Waitlist), PQWL (Pooled Quota Waitlist), RLWL (Remote
              Location Waitlist), and NOSB (No Seat Berth) CAN – Ticket
              Cancelled.{" "}
            </p>{" "}
          </>
        )}{" "}
        {mode === "flight" && (
          <>
            {" "}
            <h2>Check Flight PNR status easily</h2>{" "}
            <p>
              {" "}
              Airlines assign a <strong>PNR number</strong> (Passenger Name
              Record) for every booked ticket. With this PNR, passengers can
              track flight booking details like confirmation status, seat
              number, flight schedule changes, and cancellation updates. <br />{" "}
              During peak travel seasons like Christmas, Summer vacations, or
              festive holidays, always check your flight PNR before heading to
              the airport.{" "}
            </p>{" "}
            <hr /> <h2>What is Flight PNR?</h2>{" "}
            <p>
              {" "}
              Flight PNR is a unique booking reference number assigned by
              airlines. It helps passengers access ticket details, check-in
              status, baggage allowance, and travel itinerary. <br /> Using this
              code, you can confirm your booking, modify your flight, or cancel
              if required. It is usually printed on your e-ticket or sent via
              email/SMS by the airline after booking.{" "}
            </p>{" "}
            <hr /> <h2>How to find your Flight PNR?</h2>{" "}
            <p>
              {" "}
              You can find your Flight PNR:{" "}
              <ul>
                {" "}
                <li>
                  On your e-ticket (usually under "Booking Reference").
                </li>{" "}
                <li>In the SMS or Email sent by the airline after booking.</li>{" "}
                <li>
                  By logging into the airline’s website/app under "Manage
                  Booking".
                </li>{" "}
                <li>
                  On your boarding pass (issued after web check-in or at the
                  airport).
                </li>{" "}
              </ul>{" "}
            </p>{" "}
            <hr /> <h2>Why is Flight PNR important?</h2>{" "}
            <p>
              {" "}
              Flight PNR is essential because it allows passengers to:{" "}
              <ul>
                {" "}
                <li>
                  Check booking confirmation and flight status in real time.
                </li>{" "}
                <li>View gate number, boarding time, and terminal details.</li>{" "}
                <li>
                  Track changes like delays, cancellations, or reschedules.
                </li>{" "}
                <li>
                  Check baggage allowance and add extra baggage if required.
                </li>{" "}
                <li>
                  Request special services (meals, wheelchair, extra legroom,
                  etc.).
                </li>{" "}
              </ul>{" "}
            </p>{" "}
            <hr /> <h2>How to check Flight PNR status online?</h2>{" "}
            <p>
              {" "}
              Checking your flight PNR is simple:{" "}
              <ol>
                {" "}
                <li>Go to the official airline website or mobile app.</li>{" "}
                <li>Click on "Manage Booking" or "Check PNR Status".</li>{" "}
                <li>Enter your PNR number along with your last name.</li>{" "}
                <li>Click on "Submit" to see real-time booking details.</li>{" "}
              </ol>{" "}
              You can also check flight PNR status on third-party travel portals
              where the ticket was booked.{" "}
            </p>{" "}
            <hr /> <h2>Things to remember</h2>{" "}
            <p>
              {" "}
              <ul>
                {" "}
                <li>
                  Your PNR remains valid only till the completion of your
                  journey.
                </li>{" "}
                <li>
                  One PNR may include multiple passengers in the same booking.
                </li>{" "}
                <li>
                  If your flight is canceled, the same PNR will show refund
                  details.
                </li>{" "}
                <li>
                  Always carry a copy of your e-ticket or SMS with PNR at the
                  airport.
                </li>{" "}
              </ul>{" "}
            </p>{" "}
          </>
        )}{" "}
      </div>
      {/* Modal Popup */}
      {showModal && data && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              &times;
            </button>

            {data.type === "train" && (
              <div className="result">
                <h3>Train PNR Details</h3>
                <p>
                  <b>PNR:</b> {data.pnr}
                </p>
                <p>
                  <b>Train:</b> {data.train}
                </p>
                <p>
                  <b>Status:</b> {data.status}
                </p>
                <p>
                  <b>Passenger:</b> {data.passenger}
                </p>
                <p>
                  <b>Coach:</b> {data.coach}
                </p>
                <p>
                  <b>Seat:</b> {data.seat}
                </p>
              </div>
            )}

            {data.type === "flight" && (
              <div className="result">
                <h3>Flight Details</h3>
                <p>
                  <b>Flight No:</b> {data.flightNumber}
                </p>
                <p>
                  <b>Airline:</b> {data.airline}
                </p>
                <p>
                  <b>Status:</b> {data.status}
                </p>
                <p>
                  <b>Departure:</b> {data.departure}
                </p>
                <p>
                  <b>Arrival:</b> {data.arrival}
                </p>
                <p>
                  <b>Departure Time:</b> {data.departureTime}
                </p>
                <p>
                  <b>Arrival Time:</b> {data.arrivalTime}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
     
    </>
  );
}

export default App;
