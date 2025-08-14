import { FaDumbbell } from "react-icons/fa6";
import { BsLightningChargeFill } from "react-icons/bs";
import { GrYoga } from "react-icons/gr";
import { GiSmallFire } from "react-icons/gi";
import { FaRunning } from "react-icons/fa";
import { HiLightBulb } from "react-icons/hi";
const WorkoutSessions = () => {
    return(
        <section className="workout_session">
            <div className="wrapper">
                <h1>TOP WORKOUT SESSION-TRANSFORM YOUR FITNESS JOURNEY</h1>
                <p>At <b>PulseFit</b>, we believe every workout should bring you closer to your goals. Our Top Workout Sessions are designed to boost strength, burn calories, and keep you motivated — no matter your fitness level.</p>
                <p><FaDumbbell /> Strength Training – Build lean muscle, improve posture, and increase overall power.</p>
                <p><BsLightningChargeFill />HIIT (High-Intensity Interval Training) – Short bursts of energy for maximum fat burn in minimal time.</p>
                <p><GrYoga />Yoga & Flexibility Workouts – Enhance mobility, relieve stress, and improve balance.</p>
                <img src="/img5.jpg" alt="workout" />
            </div>
            <div className="wrapper">
                <h1>FEATURED BOOTCAMPS – TRAIN HARD, SEE REASULTS</h1>
                <p>Our Featured Bootcamps are designed to challenge your body, ignite your energy, and deliver real results — fast. Led by professional trainers in a motivating group environment, these sessions combine the best of strength training, cardio, and endurance to give you a full-body transformation.</p>
                <div className="bootcamps">
                    <div>
                        <h4><GiSmallFire /> Strength & Conditioning Bootcamp</h4>
                        <p>A perfect blend of weight training, bodyweight exercises, and functional movements. This bootcamp is designed to:</p>
                        <p>Build lean muscle mass</p>
                        <p>Improve core stability</p>
                        <p>Increase power and strength</p>
                    </div>
                    <div>
                        <h4><BsLightningChargeFill /> HIIT Power Bootcamp</h4>
                        <p>High-Intensity Interval Training at its best — short bursts of maximum effort followed by quick recovery periods. Benefits include:</p>
                        <p>Rapid calorie and fat burn</p>
                        <p>Improved cardiovascular fitness</p>
                        <p>Boosted metabolism for hours after the session</p>
                        <p>Time-efficient workouts
                        Great for those who want fast results in less time.</p>
                    </div>
                    <div>
                        <h4><FaRunning /> Endurance Challenge Bootcamp</h4>
                        <p>Test your limits with longer, high-energy circuits combining cardio drills and resistance exercises. This bootcamp focuses on:</p>
                        <p>Increasing stamina and endurance</p>
                        <p>Strengthening the heart and lungs</p>
                        <p>Improving mental toughness</p>
                    </div>
                    <div>
                        <h4><HiLightBulb /> Why Choose Our Bootcamps?</h4>
                        <p>Expert Trainers: Guiding and correcting your form for maximum safety and results.</p>
                        <p>Adaptable Workouts: Suitable for all fitness levels — from beginners to pros.</p>
                        <p>Proven Results: Our bootcamps are structured to deliver measurable progress.</p>
                        <p>Proven Results: Our bootcamps are structured to deliver measurable progress.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default WorkoutSessions;