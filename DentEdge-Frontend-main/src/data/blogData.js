 // Centralized blog data with full content for individual blog posts
 
 export const blogAuthors = {
   'dr-sarah-johnson': {
     id: 'dr-sarah-johnson',
     name: 'Dr. Sarah Johnson',
     role: 'Chief Dental Officer',
     image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop',
     bio: 'Dr. Sarah Johnson is our Chief Dental Officer with over 15 years of experience in cosmetic and restorative dentistry. She is passionate about helping patients achieve their dream smiles through cutting-edge treatments and compassionate care.',
     specialties: ['Dental Implants', 'Cosmetic Dentistry', 'Smile Makeovers']
   },
   'dr-michael-chen': {
     id: 'dr-michael-chen',
     name: 'Dr. Michael Chen',
     role: 'Orthodontic Specialist',
     image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
     bio: 'Dr. Michael Chen specializes in orthodontics and preventive care. With a focus on patient education, he helps families understand the importance of early intervention and proper oral hygiene practices.',
     specialties: ['Orthodontics', 'Invisalign', 'Preventive Care']
   },
   'dr-emily-davis': {
     id: 'dr-emily-davis',
     name: 'Dr. Emily Davis',
     role: 'Endodontic Specialist',
     image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop',
     bio: 'Dr. Emily Davis is our endodontic expert, specializing in root canal therapy and treating complex dental infections. Her gentle approach and advanced techniques ensure comfortable, successful treatments.',
     specialties: ['Root Canal Therapy', 'Endodontics', 'Pain Management']
   },
   'dr-lisa-park': {
     id: 'dr-lisa-park',
     name: 'Dr. Lisa Park',
     role: 'Pediatric Dentist',
     image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&h=200&fit=crop',
     bio: 'Dr. Lisa Park is dedicated to making dental visits fun and stress-free for children. With specialized training in pediatric dentistry, she creates positive experiences that set kids up for a lifetime of healthy smiles.',
     specialties: ['Pediatric Dentistry', 'Preventive Care', 'Child Psychology']
   },
   'dr-james-wilson': {
     id: 'dr-james-wilson',
     name: 'Dr. James Wilson',
     role: 'Digital Dentistry Lead',
     image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop',
     bio: 'Dr. James Wilson leads our digital dentistry initiatives, integrating the latest technology to improve patient outcomes. He is passionate about innovation and its potential to transform dental care.',
     specialties: ['Digital Dentistry', '3D Imaging', 'CAD/CAM Technology']
   }
 };
 
 export const blogPosts = [
   {
     id: 1,
     slug: 'complete-guide-dental-implants',
     title: 'The Complete Guide to Dental Implants: Everything You Need to Know',
     excerpt: 'Dental implants have revolutionized tooth replacement. Learn about the procedure, benefits, recovery process, and what makes them the gold standard in modern dentistry.',
     image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&h=600&fit=crop',
     category: 'Cosmetic',
     authorId: 'dr-sarah-johnson',
     date: 'January 28, 2026',
     readTime: '8 min read',
     featured: true,
     tags: ['Dental Implants', 'Tooth Replacement', 'Cosmetic Dentistry', 'Oral Surgery'],
     content: `
 ## What Are Dental Implants?
 
 Dental implants are titanium posts surgically placed into your jawbone to serve as artificial tooth roots. Once healed, they provide a stable foundation for replacement teeth that look, feel, and function just like natural teeth.
 
 Unlike dentures or bridges, implants don't rely on neighboring teeth for support. They integrate directly with your bone through a process called osseointegration, creating a permanent solution that can last a lifetime with proper care.
 
 ## Benefits of Dental Implants
 
 ### Natural Look and Feel
 Implants are designed to look, feel, and function like your natural teeth. The crown placed on top is custom-made to match your existing teeth in color, shape, and size.
 
 ### Improved Oral Health
 Unlike tooth-supported bridges, implants don't require reducing adjacent teeth. More of your own teeth are left intact, improving long-term oral health.
 
 ### Durability and Longevity
 With proper care, dental implants can last a lifetime. The titanium post fuses with your jawbone, creating a stable, permanent foundation.
 
 ### Prevent Bone Loss
 When you lose teeth, the jawbone in that area begins to deteriorate. Implants stimulate bone growth, helping maintain your facial structure.
 
 ## The Implant Procedure
 
 ### Initial Consultation
 Your journey begins with a comprehensive examination, including 3D imaging to assess your bone density and plan the precise placement of your implants.
 
 ### Implant Placement
 During surgery, the titanium post is placed into your jawbone. This is typically done under local anesthesia, and most patients report minimal discomfort.
 
 ### Healing Period
 Over 3-6 months, the implant fuses with your bone through osseointegration. During this time, you may wear a temporary crown.
 
 ### Crown Placement
 Once healed, a custom-made crown is attached to the implant, completing your new smile.
 
 ## Are You a Good Candidate?
 
 Ideal candidates for dental implants should have:
 - Good overall health
 - Adequate bone density (or be willing to undergo bone grafting)
 - Healthy gums
 - Commitment to good oral hygiene
 - Non-smoker or willing to quit
 
 ## Recovery and Aftercare
 
 Most patients can return to normal activities within a day or two. Following your dentist's aftercare instructions is crucial for successful healing:
 
 - Take prescribed medications as directed
 - Eat soft foods initially
 - Avoid smoking and alcohol
 - Practice gentle oral hygiene
 - Attend all follow-up appointments
 
 ## Investment in Your Future
 
 While dental implants may have a higher initial cost than other options, their longevity and benefits make them a worthwhile investment. Many patients find that implants pay for themselves over time compared to repeatedly replacing dentures or bridges.
     `
   },
   {
     id: 2,
     slug: '5-daily-habits-healthier-teeth-gums',
     title: '5 Daily Habits for Healthier Teeth and Gums',
     excerpt: 'Simple yet effective daily routines that can transform your oral health and prevent common dental problems.',
     image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop',
     category: 'Prevention',
     authorId: 'dr-michael-chen',
     date: 'January 25, 2026',
     readTime: '5 min read',
     featured: false,
     tags: ['Oral Hygiene', 'Prevention', 'Daily Care', 'Healthy Habits'],
     content: `
 ## Building a Foundation for Oral Health
 
 Great oral health doesn't happen by accident. It's the result of consistent, daily habits that protect your teeth and gums from decay and disease. Here are five essential habits that can transform your dental health.
 
 ## 1. Brush Properly Twice a Day
 
 Brushing seems simple, but many people don't do it correctly. Use a soft-bristled brush and fluoride toothpaste. Brush for a full two minutes, covering all surfaces of your teeth.
 
 ### The Right Technique
 - Hold your brush at a 45-degree angle to your gums
 - Use gentle, short strokes
 - Don't forget the back of your teeth and your tongue
 - Replace your brush every 3-4 months
 
 ## 2. Floss Daily
 
 Brushing only cleans about 60% of your tooth surfaces. Flossing reaches the areas between teeth where bacteria love to hide.
 
 ### Making Flossing a Habit
 - Keep floss visible as a reminder
 - Use floss picks if traditional floss is difficult
 - Be gentle to avoid damaging your gums
 - Floss before brushing for best results
 
 ## 3. Stay Hydrated with Water
 
 Water is essential for oral health. It helps wash away food particles and bacteria, stimulates saliva production, and keeps your mouth from becoming dry.
 
 ### Tips for Better Hydration
 - Drink water after meals and snacks
 - Choose water over sugary drinks
 - Aim for 8 glasses a day
 - Consider a water bottle with time markers
 
 ## 4. Limit Sugar and Acidic Foods
 
 Sugar feeds the bacteria that cause cavities. Acidic foods erode tooth enamel. While you don't need to eliminate these entirely, moderation is key.
 
 ### Smart Eating Habits
 - Eat sweets with meals rather than as snacks
 - Use a straw for acidic drinks
 - Wait 30 minutes after acidic foods before brushing
 - Choose cheese or nuts as tooth-friendly snacks
 
 ## 5. Don't Skip Dental Checkups
 
 Even with perfect home care, professional cleanings and exams are essential. Your dentist can catch problems early and remove tartar that brushing can't.
 
 ### Making Appointments Easy
 - Schedule your next appointment before leaving
 - Set calendar reminders
 - Consider early morning or lunch appointments
 - Find a dentist you trust and feel comfortable with
 
 ## The Compound Effect
 
 These habits may seem small, but their effects compound over time. Consistent daily care prevents most dental problems before they start, saving you time, money, and discomfort in the long run.
     `
   },
   {
     id: 3,
     slug: 'understanding-root-canal-treatment-myths-facts',
     title: 'Understanding Root Canal Treatment: Myths vs Facts',
     excerpt: 'Debunking common misconceptions about root canal therapy and why it\'s nothing to fear.',
     image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop',
     category: 'Oral Health',
     authorId: 'dr-emily-davis',
     date: 'January 22, 2026',
     readTime: '6 min read',
     featured: false,
     tags: ['Root Canal', 'Endodontics', 'Dental Myths', 'Pain Management'],
     content: `
 ## The Truth About Root Canals
 
 Few dental procedures have a worse reputation than root canals. But this reputation is largely undeserved. Modern root canal therapy is comfortable, effective, and saves millions of teeth every year.
 
 ## Common Myths Debunked
 
 ### Myth 1: Root Canals Are Extremely Painful
 
 **The Truth:** With modern anesthetics and techniques, root canals are no more uncomfortable than getting a filling. In fact, root canals relieve the severe pain caused by infected teeth.
 
 Most patients report feeling pressure but minimal pain during the procedure. Post-procedure discomfort is usually mild and manageable with over-the-counter pain relievers.
 
 ### Myth 2: Extraction Is Better Than Root Canal
 
 **The Truth:** Saving your natural tooth is almost always the better option. Natural teeth provide better chewing function, maintain your jawbone, and don't require the additional procedures that tooth replacement involves.
 
 ### Myth 3: Root Canals Cause Illness
 
 **The Truth:** This myth originated from poorly designed research from nearly 100 years ago. Modern science has thoroughly debunked any connection between root canals and systemic disease.
 
 Root canals actually remove infection and prevent it from spreading to other parts of your body.
 
 ## What Really Happens During a Root Canal
 
 ### Step 1: Diagnosis and Anesthesia
 Your dentist will take X-rays to see the shape of the root canals and determine the extent of infection. Then, local anesthesia is administered to ensure your comfort.
 
 ### Step 2: Accessing the Pulp
 A small opening is made in the crown of the tooth to access the pulp chamber.
 
 ### Step 3: Cleaning and Shaping
 The infected pulp is removed, and the root canals are cleaned, shaped, and disinfected using specialized instruments.
 
 ### Step 4: Filling the Canals
 The cleaned canals are filled with a rubber-like material called gutta-percha and sealed.
 
 ### Step 5: Restoration
 A crown is typically placed to protect the tooth and restore full function.
 
 ## Signs You May Need a Root Canal
 
 - Severe toothache when chewing or applying pressure
 - Prolonged sensitivity to hot or cold
 - Darkening of the tooth
 - Swelling and tenderness in nearby gums
 - A persistent pimple on the gums
 
 ## The Modern Experience
 
 Today's root canal therapy benefits from advanced technology including digital imaging, rotary instruments, and dental microscopes. These innovations make the procedure faster, more precise, and more comfortable than ever before.
 
 Don't let fear prevent you from saving your tooth. If you're experiencing symptoms, schedule an evaluation as soon as possible.
     `
   },
   {
     id: 4,
     slug: 'childs-first-dental-visit-success',
     title: 'How to Make Your Child\'s First Dental Visit a Success',
     excerpt: 'Tips for parents to prepare their little ones for a positive experience at the dentist.',
     image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop',
     category: 'Kids',
     authorId: 'dr-lisa-park',
     date: 'January 18, 2026',
     readTime: '4 min read',
     featured: false,
     tags: ['Pediatric Dentistry', 'First Visit', 'Children', 'Parent Tips'],
     content: `
 ## Setting the Stage for Healthy Smiles
 
 Your child's first dental visit sets the tone for their relationship with dental care for years to come. With the right preparation, you can help ensure a positive experience that builds confidence and healthy habits.
 
 ## When to Schedule the First Visit
 
 The American Academy of Pediatric Dentistry recommends scheduling your child's first dental visit by their first birthday or within six months of their first tooth appearing.
 
 Early visits help:
 - Identify potential problems early
 - Establish a dental home
 - Familiarize your child with the dental environment
 - Educate parents on proper oral care
 
 ## Preparing at Home
 
 ### Read Books About the Dentist
 Children's books about dental visits can help normalize the experience. Look for stories with friendly dentist characters and positive outcomes.
 
 ### Play Pretend
 Practice at home by counting your child's teeth or having them open wide. Let them play dentist with a stuffed animal.
 
 ### Stay Positive
 Children pick up on their parents' anxiety. Speak positively about the dentist and avoid sharing any negative experiences you may have had.
 
 ### Choose Your Words Carefully
 Avoid words like "hurt," "shot," or "pain." Instead, use phrases like "count your teeth" and "check your smile."
 
 ## What to Expect at the First Visit
 
 ### The Lap Exam
 For very young children, the exam often happens with the child on the parent's lap. This provides comfort and security.
 
 ### A Gentle Examination
 The dentist will:
 - Check all teeth for decay
 - Examine the gums and jaw
 - Evaluate bite and development
 - Perform a gentle cleaning if appropriate
 
 ### Education for Parents
 You'll receive guidance on:
 - Brushing and flossing techniques
 - Diet recommendations
 - Teething and thumb-sucking
 - Fluoride needs
 
 ## Tips for the Day Of
 
 ### Schedule Wisely
 Choose a time when your child is typically well-rested and cooperative. Morning appointments often work best.
 
 ### Bring Comfort Items
 A favorite toy or blanket can provide security in the new environment.
 
 ### Stay Calm
 Your relaxed demeanor helps your child feel safe. Take deep breaths and smile.
 
 ### Celebrate Afterward
 Praise your child for their bravery. Consider a special activity or small reward (not candy!) to create positive associations.
 
 ## Building Lifelong Habits
 
 A positive first visit is just the beginning. Regular checkups every six months help maintain oral health and reinforce that the dentist is a friend, not something to fear.
     `
   },
   {
     id: 5,
     slug: 'latest-advances-digital-dentistry',
     title: 'The Latest Advances in Digital Dentistry',
     excerpt: 'From 3D printing to AI diagnostics, discover how technology is transforming dental care.',
     image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
     category: 'Technology',
     authorId: 'dr-james-wilson',
     date: 'January 15, 2026',
     readTime: '7 min read',
     featured: false,
     tags: ['Digital Dentistry', 'Technology', 'Innovation', '3D Printing'],
     content: `
 ## The Digital Revolution in Dentistry
 
 The dental industry is experiencing a technological renaissance. From the way we diagnose conditions to how we create restorations, digital technology is making dental care faster, more accurate, and more comfortable for patients.
 
 ## 3D Imaging and CBCT Scans
 
 Traditional X-rays provide valuable information, but Cone Beam Computed Tomography (CBCT) takes imaging to another level.
 
 ### Benefits of 3D Imaging
 - Complete view of teeth, bone, and soft tissues
 - Precise measurements for implant planning
 - Better detection of hidden problems
 - Reduced radiation compared to medical CT scans
 
 ## Intraoral Scanners
 
 Gone are the days of uncomfortable impression trays filled with gooey material. Digital scanners create precise 3D models of your teeth in minutes.
 
 ### How They Work
 A small wand with a camera captures thousands of images as it moves across your teeth. Software stitches these together into an accurate digital model.
 
 ### Advantages
 - More comfortable for patients
 - Faster than traditional impressions
 - Instant visualization on screen
 - Easy to share with labs and specialists
 
 ## CAD/CAM Technology
 
 Computer-Aided Design and Computer-Aided Manufacturing allow us to design and create restorations in-house.
 
 ### Same-Day Crowns
 What once required weeks and multiple appointments can now be completed in a single visit. The process:
 
 1. Digital scan of your tooth
 2. Design the crown on computer
 3. Mill the crown from a ceramic block
 4. Fit and bond the crown
 
 ## 3D Printing in Dentistry
 
 3D printing is revolutionizing how we create dental appliances, surgical guides, and models.
 
 ### Current Applications
 - Custom surgical guides for precise implant placement
 - Clear aligners and retainers
 - Dental models for treatment planning
 - Temporary crowns and bridges
 - Night guards and sports guards
 
 ## Artificial Intelligence
 
 AI is beginning to assist with diagnosis and treatment planning.
 
 ### AI Applications
 - Detecting cavities on X-rays with high accuracy
 - Identifying signs of oral cancer
 - Predicting treatment outcomes
 - Streamlining administrative tasks
 
 ## Teledentistry
 
 Virtual consultations are making dental care more accessible, especially for initial consultations, follow-ups, and emergency triage.
 
 ## Looking Ahead
 
 The future promises even more exciting developments: robotic assistance in surgery, augmented reality for education and planning, and further AI integration. One thing is certain—technology will continue to improve the dental experience for everyone.
     `
   },
   {
     id: 6,
     slug: 'foods-naturally-whiten-teeth',
     title: 'Foods That Naturally Whiten Your Teeth',
     excerpt: 'Discover which foods can help brighten your smile naturally while improving your overall health.',
     image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=600&h=400&fit=crop',
     category: 'Nutrition',
     authorId: 'dr-sarah-johnson',
     date: 'January 12, 2026',
     readTime: '5 min read',
     featured: false,
     tags: ['Teeth Whitening', 'Nutrition', 'Natural Remedies', 'Diet'],
     content: `
 ## Eat Your Way to a Brighter Smile
 
 While professional whitening delivers the most dramatic results, certain foods can help maintain and even enhance your smile's brightness naturally. Here's what to add to your grocery list.
 
 ## Crunchy Fruits and Vegetables
 
 ### Apples
 Known as nature's toothbrush, apples stimulate saliva production and their crunchy texture helps scrub teeth clean. The malic acid in apples also contributes to whitening.
 
 ### Carrots and Celery
 These vegetables act as natural abrasives, helping to scrub away surface stains. Their high water content also helps rinse away food particles.
 
 ### Strawberries
 Despite their red color, strawberries contain malic acid, which can help dissolve surface stains. Their seeds also provide a gentle scrubbing action.
 
 ## Dairy Products
 
 ### Cheese
 Cheese is a superfood for your teeth. It's high in calcium, which strengthens enamel, and contains casein, a protein that helps repair tooth enamel. Aged cheeses also help stimulate saliva.
 
 ### Yogurt
 Like cheese, yogurt provides calcium and phosphorus that strengthen tooth enamel. Choose plain varieties without added sugar.
 
 ## Other Whitening Foods
 
 ### Pineapple
 Pineapple contains bromelain, an enzyme that acts as a natural stain remover. It's one of the few foods that naturally contains this compound.
 
 ### Broccoli
 The high iron content in broccoli creates a protective coating on teeth that can help prevent staining and acid erosion.
 
 ### Nuts and Seeds
 The abrasive texture of nuts helps remove plaque and stains. They're also high in protein and low in sugar.
 
 ## Foods to Limit
 
 While adding whitening foods to your diet, consider reducing:
 
 ### Staining Beverages
 - Coffee and tea
 - Red wine
 - Dark sodas
 - Colored sports drinks
 
 ### Staining Foods
 - Berries (except strawberries eaten in moderation)
 - Tomato-based sauces
 - Soy sauce
 - Balsamic vinegar
 
 ## Tips for Eating Smart
 
 ### Use a Straw
 When drinking staining beverages, use a straw to minimize contact with teeth.
 
 ### Rinse After Eating
 Swish with water after consuming staining foods to prevent them from sitting on your teeth.
 
 ### Don't Brush Immediately
 Wait at least 30 minutes after eating acidic foods before brushing, as acid temporarily softens enamel.
 
 ### End Meals with Water or Cheese
 Both help neutralize acids and protect your teeth.
 
 ## A Balanced Approach
 
 While these foods can help, they're not a substitute for professional care. Regular dental cleanings and professional whitening will always deliver the best results. But incorporating these foods into a healthy diet is a delicious way to support your smile.
     `
   },
   {
     id: 7,
     slug: 'invisalign-vs-traditional-braces',
     title: 'Invisalign vs Traditional Braces: Which is Right for You?',
     excerpt: 'A comprehensive comparison to help you make an informed decision about orthodontic treatment.',
     image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop',
     category: 'Cosmetic',
     authorId: 'dr-michael-chen',
     date: 'January 8, 2026',
     readTime: '6 min read',
     featured: false,
     tags: ['Invisalign', 'Braces', 'Orthodontics', 'Teeth Straightening'],
     content: `
 ## Choosing Your Path to a Straighter Smile
 
 Both Invisalign and traditional braces can give you the straight, beautiful smile you've always wanted. But which is right for your unique situation? Let's compare these popular orthodontic options.
 
 ## How They Work
 
 ### Traditional Braces
 Metal or ceramic brackets are bonded to your teeth and connected by wires. Your orthodontist adjusts the wires periodically to guide teeth into proper position.
 
 ### Invisalign
 A series of custom-made, clear plastic aligners are worn over your teeth. You switch to a new set every 1-2 weeks as your teeth gradually shift into alignment.
 
 ## Appearance
 
 ### Traditional Braces
 - Metal braces are visible when you smile or speak
 - Ceramic braces blend in better but can stain
 - Colored bands can be fun for kids and teens
 
 ### Invisalign
 - Nearly invisible when worn
 - Attachments (small tooth-colored bumps) may be needed
 - Aligners can be removed for photos or special occasions
 
 ## Comfort
 
 ### Traditional Braces
 - Initial discomfort and adjustment period
 - Brackets and wires can irritate cheeks and lips
 - Tightening appointments can cause temporary soreness
 
 ### Invisalign
 - Smooth plastic is generally more comfortable
 - Each new aligner causes mild pressure for a day or two
 - No sharp edges to irritate soft tissues
 
 ## Lifestyle Considerations
 
 ### Eating and Drinking
 **Braces:** Certain foods are off-limits (popcorn, hard candy, sticky foods). Eating with braces requires more care.
 
 **Invisalign:** Remove aligners to eat and drink anything. No food restrictions, but you must brush before putting aligners back in.
 
 ### Oral Hygiene
 **Braces:** Require extra time and special tools (floss threaders, interdental brushes) to clean around brackets and wires.
 
 **Invisalign:** Remove aligners to brush and floss normally. Aligners must be cleaned regularly.
 
 ### Compliance
 **Braces:** Work 24/7 with no patient effort required.
 
 **Invisalign:** Must be worn 20-22 hours daily. Success depends on patient compliance.
 
 ## Treatment Capabilities
 
 ### What Braces Handle Better
 - Severe crowding or spacing
 - Complex bite issues
 - Significant tooth rotations
 - Some cases requiring extractions
 
 ### What Invisalign Handles Well
 - Mild to moderate crowding
 - Gaps between teeth
 - Minor bite adjustments
 - Cases with predictable movements
 
 ## Treatment Time
 
 Both options typically require 12-24 months, though complex cases may take longer. Invisalign may be faster for simpler cases, while braces may be more efficient for complex movements.
 
 ## Cost Comparison
 
 Costs vary widely based on location and complexity. In general, Invisalign and braces are comparably priced, though Invisalign may cost slightly more in some areas.
 
 ## Making Your Decision
 
 The best choice depends on your specific needs, lifestyle, and preferences. Schedule a consultation to discuss which option will work best for your unique situation.
     `
   },
   {
     id: 8,
     slug: 'oral-health-heart-disease-connection',
     title: 'The Connection Between Oral Health and Heart Disease',
     excerpt: 'Emerging research reveals the surprising link between your mouth and cardiovascular health.',
     image: 'https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=600&h=400&fit=crop',
     category: 'Oral Health',
     authorId: 'dr-emily-davis',
     date: 'January 5, 2026',
     readTime: '8 min read',
     featured: false,
     tags: ['Heart Health', 'Gum Disease', 'Inflammation', 'Systemic Health'],
     content: `
 ## The Mouth-Heart Connection
 
 Your mouth is more connected to the rest of your body than you might think. Growing research suggests that the health of your gums may directly impact your cardiovascular health.
 
 ## Understanding the Link
 
 ### The Role of Inflammation
 Periodontal (gum) disease is an inflammatory condition. When your gums are infected, inflammatory markers enter your bloodstream and can contribute to systemic inflammation throughout your body, including in your arteries.
 
 ### Bacterial Spread
 The same bacteria that cause gum disease can enter your bloodstream through inflamed gum tissue. These bacteria have been found in arterial plaque, suggesting they may play a role in atherosclerosis.
 
 ## What the Research Shows
 
 ### Statistical Connections
 Studies have found that people with periodontal disease have a significantly higher risk of heart disease. Some research suggests the risk may be 2-3 times higher.
 
 ### Shared Risk Factors
 Gum disease and heart disease share many risk factors:
 - Smoking
 - Diabetes
 - Poor diet
 - Obesity
 - Age
 
 This makes it challenging to determine causation, but the association is clear.
 
 ## How Gum Disease Develops
 
 ### The Progression
 1. **Gingivitis:** Early gum inflammation. Gums may bleed when brushing.
 2. **Periodontitis:** Advanced gum disease. Gums pull away from teeth, creating pockets where bacteria thrive.
 3. **Advanced Periodontitis:** Bone and tissue destruction. Tooth loss becomes possible.
 
 ### Warning Signs
 - Red, swollen, or tender gums
 - Bleeding when brushing or flossing
 - Persistent bad breath
 - Receding gums
 - Loose teeth
 - Changes in bite
 
 ## Protecting Both Your Mouth and Heart
 
 ### Daily Oral Care
 - Brush twice daily with fluoride toothpaste
 - Floss daily to remove plaque between teeth
 - Use an antimicrobial mouthwash if recommended
 
 ### Professional Care
 - Schedule regular dental checkups and cleanings
 - Get treatment promptly if gum disease is detected
 - Follow your dentist's recommendations for deep cleaning if needed
 
 ### Lifestyle Factors
 - Don't smoke or use tobacco
 - Eat a heart-healthy diet rich in fruits, vegetables, and whole grains
 - Maintain a healthy weight
 - Exercise regularly
 - Manage stress
 - Control blood sugar if diabetic
 
 ## When to Take Action
 
 If you notice signs of gum disease, don't wait. Early treatment can reverse gingivitis and prevent progression to more serious disease.
 
 Similarly, if you have heart disease or are at high risk, pay extra attention to your oral health. Tell your dentist about your heart condition and any medications you take.
 
 ## The Bottom Line
 
 While we can't definitively say that gum disease causes heart disease, the evidence strongly suggests that oral health matters for cardiovascular health. Taking care of your gums is a smart investment in your overall well-being.
     `
   },
   {
     id: 9,
     slug: 'preventing-cavities-parents-guide',
     title: 'Preventing Cavities: A Parent\'s Guide',
     excerpt: 'Essential strategies to protect your children\'s teeth from decay and establish healthy habits early.',
     image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=600&h=400&fit=crop',
     category: 'Kids',
     authorId: 'dr-lisa-park',
     date: 'January 2, 2026',
     readTime: '5 min read',
     featured: false,
     tags: ['Cavity Prevention', 'Children', 'Parent Tips', 'Oral Hygiene'],
     content: `
 ## Building Cavity-Free Smiles
 
 Childhood cavities are one of the most common chronic diseases, but they're also one of the most preventable. As a parent, you have the power to set your child up for a lifetime of healthy teeth.
 
 ## Understanding Cavities
 
 ### How Cavities Form
 Cavities develop when bacteria in the mouth feed on sugars from food and drinks. These bacteria produce acids that attack tooth enamel, eventually creating holes (cavities).
 
 ### Why Baby Teeth Matter
 "They're just baby teeth" is a dangerous myth. Baby teeth:
 - Guide permanent teeth into proper position
 - Allow children to eat and speak properly
 - Can cause pain and infection if decayed
 - Affect self-esteem and social development
 
 ## Prevention Strategies by Age
 
 ### Infants (0-12 months)
 - Clean gums with a soft, damp cloth after feedings
 - Never put baby to bed with a bottle of milk or juice
 - Avoid sharing utensils that transfer cavity-causing bacteria
 - Schedule first dental visit by first birthday
 
 ### Toddlers (1-3 years)
 - Use a tiny smear of fluoride toothpaste
 - Brush twice daily—parents should do the brushing
 - Limit juice and avoid soda entirely
 - Offer water between meals
 
 ### Preschoolers (3-6 years)
 - Use a pea-sized amount of fluoride toothpaste
 - Supervise brushing and help with hard-to-reach areas
 - Teach proper brushing technique
 - Begin flossing when teeth touch
 
 ### School-Age Children (6+ years)
 - Children can brush independently but may need monitoring
 - Reinforce the importance of brushing before bed
 - Encourage healthy snack choices
 - Consider dental sealants for permanent molars
 
 ## Nutrition for Healthy Teeth
 
 ### Foods to Encourage
 - Cheese and dairy products
 - Crunchy vegetables
 - Fresh fruits
 - Water as the primary beverage
 - Nuts and seeds (age-appropriate)
 
 ### Foods to Limit
 - Candy and sweets
 - Sugary drinks including juice
 - Sticky snacks like fruit snacks and dried fruit
 - Crackers and chips (which break down into sugars)
 
 ## The Role of Fluoride
 
 Fluoride strengthens tooth enamel and helps prevent cavities. Sources include:
 - Fluoridated tap water
 - Fluoride toothpaste
 - Professional fluoride treatments at dental visits
 
 ## Dental Sealants
 
 Sealants are thin protective coatings applied to the chewing surfaces of back teeth. They can reduce cavity risk by up to 80% in molars.
 
 ### When to Get Sealants
 - First molars appear around age 6
 - Second molars appear around age 12
 - Sealants should be applied soon after these teeth emerge
 
 ## Making Oral Care Fun
 
 - Let children choose their own toothbrush
 - Use a timer or play a two-minute song
 - Create a reward chart for consistent brushing
 - Make it a family activity
 - Read books about taking care of teeth
 
 ## Regular Dental Visits
 
 Professional cleanings and exams every six months allow us to:
 - Catch problems early
 - Apply preventive treatments
 - Reinforce good habits
 - Make dental care a normal part of life
 
 Start early, stay consistent, and your child will thank you with a healthy smile that lasts a lifetime.
     `
   }
 ];
 
 // Helper function to get related posts based on category
 export const getRelatedPosts = (currentPostId, category, limit = 3) => {
   return blogPosts
     .filter(post => post.id !== currentPostId && post.category === category)
     .slice(0, limit);
 };
 
 // Helper function to get a post by slug
 export const getPostBySlug = (slug) => {
   return blogPosts.find(post => post.slug === slug);
 };
 
 // Helper function to get featured post
 export const getFeaturedPost = () => {
   return blogPosts.find(post => post.featured);
 };
 
 // Helper function to get author by ID
 export const getAuthorById = (authorId) => {
   return blogAuthors[authorId];
 };