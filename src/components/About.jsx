const About = () => {
  return (
    <>
     
        <section className="story-section">
            <div className="story-card">
                <h2 className="section-title">Our Story</h2>
                <div className="story-content">
                    <p className="story-text">
                        What started as a passion project in a small home kitchen has blossomed into 
                        a beloved local cookie shop. We believe that the perfect cookie isn't just about 
                        taste—it's about creating moments of joy and comfort in every bite.
                    </p>
                    <p className="story-text">
                        Using time-honored recipes passed down through generations, combined with innovative 
                        flavor combinations, we craft each cookie with love and the finest ingredients. 
                        Our commitment to quality means using real butter, premium chocolate, and locally 
                        sourced ingredients whenever possible.
                    </p>
                </div>
            </div>
        </section>

        <section className="values-section">
            <h2 className="section-title center">What We Value</h2>
            <div className="values-grid">
                <div className="value-card quality">
                    <div className="value-icon">🍪</div>
                    <h3 className="value-title">Quality</h3>
                    <p className="value-text">
                        Only the finest ingredients make it into our cookies. No shortcuts, no compromises.
                    </p>
                </div>
                <div className="value-card passion">
                    <div className="value-icon">💝</div>
                    <h3 className="value-title">Passion</h3>
                    <p className="value-text">
                        Every cookie is baked with love and dedication to perfection in every batch.
                    </p>
                </div>
                <div className="value-card sustainability">
                    <div className="value-icon">🌱</div>
                    <h3 className="value-title">Sustainability</h3>
                    <p className="value-text">
                        We source locally and use eco-friendly packaging to protect our planet.
                    </p>
                </div>
            </div>
        </section>

        <section className="team-section">
            <h2 className="section-title center">Meet Our Bakers</h2>
            <div className="team-grid">
                <div className="team-card">
                    <div className="team-info">
                        <div className="team-avatar sarah">👩‍🍳</div>
                        <div className="team-details">
                            <h3 className="team-name">Sarah Mitchell</h3>
                            <p className="team-role">Head Baker & Founder</p>
                            <p className="team-bio">
                                With over 15 years of baking experience, Sarah brings artistry and precision 
                                to every recipe we create.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-info">
                        <div className="team-avatar james">👨‍🍳</div>
                        <div className="team-details">
                            <h3 className="team-name">James Chen</h3>
                            <p className="team-role">Creative Director</p>
                            <p className="team-bio">
                                James brings innovation to our kitchen, developing unique flavor combinations 
                                that surprise and delight.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="commitment-section">
            <div className="commitment-card">
                <h2 className="section-title">Our Commitment</h2>
                <p className="commitment-text">
                    We're not just baking cookies—we're creating experiences, preserving traditions, 
                    and building a community around the simple joy of a freshly baked treat. 
                    Thank you for being part of our journey.
                </p>
            </div>
        </section>
        <hr/>
    
    </>
  );
};

export default About;

