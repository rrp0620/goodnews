/**
 * Sample in-memory stories for v0. Schema: id, title, summary, source, url, imageUrl, country, category, publishedAt, createdAt.
 */
const now = new Date().toISOString();

function story(id, title, summary, source, url, imageUrl, country, category, publishedAt) {
  return {
    id,
    title,
    summary,
    source,
    url,
    imageUrl: imageUrl ?? null,
    country: country ?? null,
    category,
    publishedAt,
    createdAt: now,
  };
}

const SAMPLE_STORIES = [
  story('1', 'Community Garden Feeds Hundreds in Downtown', 'A volunteer-run garden has donated over 2,000 lbs of produce to local food banks this season.', 'Good News Network', 'https://example.com/1', null, 'US', 'community', '2025-02-14T10:00:00.000Z'),
  story('2', 'Teen Inventor Wins National Science Prize', '17-year-old designed a low-cost water filter now being piloted in three countries.', 'Positive News', 'https://example.com/2', 'https://picsum.photos/400/200?r=2', 'UK', 'science', '2025-02-14T09:30:00.000Z'),
  story('3', 'Reforesting Project Reaches One Million Trees', 'NGO and local partners hit their milestone two years ahead of schedule.', 'Good News Network', 'https://example.com/3', null, 'Kenya', 'environment', '2025-02-13T14:00:00.000Z'),
  story('4', 'Free Tutoring Program Expands to 50 Schools', 'After a successful pilot, the program will serve an estimated 12,000 students.', 'Positive News', 'https://example.com/4', null, null, 'education', '2025-02-13T11:00:00.000Z'),
  story('5', 'Rescue Dog Becomes Certified Therapy Animal', 'Once abandoned, the dog now visits hospitals and schools to bring comfort.', 'Good News Network', 'https://example.com/5', 'https://picsum.photos/400/200?r=5', 'US', 'animals', '2025-02-12T16:00:00.000Z'),
  story('6', 'Solar Co-op Cuts Energy Bills for 200 Families', 'Neighborhood collective negotiated bulk installation and financing.', 'Positive News', 'https://example.com/6', null, 'Spain', 'environment', '2025-02-12T08:00:00.000Z'),
  story('7', 'New Bike Lane Network Completes Phase Two', 'City reports 40% increase in cycling since the first phase opened.', 'Good News Network', 'https://example.com/7', null, 'Canada', 'transport', '2025-02-11T12:00:00.000Z'),
  story('8', 'Chef Opens Pay-What-You-Can Restaurant', 'No fixed prices; diners give what they can to reduce food insecurity.', 'Positive News', 'https://example.com/8', 'https://picsum.photos/400/200?r=8', null, 'community', '2025-02-11T09:00:00.000Z'),
  story('9', 'Youth Orchestra Performs at National Hall', 'Under-18 ensemble from an underserved area received a standing ovation.', 'Good News Network', 'https://example.com/9', null, 'US', 'culture', '2025-02-10T19:00:00.000Z'),
  story('10', 'Beach Cleanup Removes 5 Tons of Plastic', 'Annual event drew record numbers of volunteers across 12 beaches.', 'Positive News', 'https://example.com/10', null, 'Australia', 'environment', '2025-02-10T06:00:00.000Z'),
  story('11', 'Library Program Distributes Free Books to Kids', 'Partnership with publishers ensures every child can take home a book each month.', 'Good News Network', 'https://example.com/11', null, 'US', 'education', '2025-02-09T14:00:00.000Z'),
  story('12', 'Startup Recycles Ocean Plastic Into Sneakers', 'Shoes are sold at cost in regions most affected by plastic pollution.', 'Positive News', 'https://example.com/12', 'https://picsum.photos/400/200?r=12', 'Indonesia', 'business', '2025-02-09T10:00:00.000Z'),
  story('13', 'Neighbors Build Wheelchair-Accessible Park', 'Crowdfunded project opened with inclusive play equipment and paths.', 'Good News Network', 'https://example.com/13', null, 'UK', 'community', '2025-02-08T15:00:00.000Z'),
  story('14', 'Meditation App Hits 10M Downloads', 'Free app developed by a nonprofit to support mental health.', 'Positive News', 'https://example.com/14', null, null, 'health', '2025-02-08T08:00:00.000Z'),
  story('15', 'Rare Bird Population Doubles in Five Years', 'Conservation efforts and habitat restoration credited for the rebound.', 'Good News Network', 'https://example.com/15', 'https://picsum.photos/400/200?r=15', 'New Zealand', 'animals', '2025-02-07T11:00:00.000Z'),
  story('16', 'Company Offers Paid Leave for Caregivers', 'New policy gives up to 12 weeks for employees caring for family members.', 'Positive News', 'https://example.com/16', null, 'Germany', 'business', '2025-02-07T07:00:00.000Z'),
  story('17', 'Students Build Tiny Homes for Homeless Veterans', 'Vocational program pairs construction skills with community service.', 'Good News Network', 'https://example.com/17', null, 'US', 'community', '2025-02-06T16:00:00.000Z'),
  story('18', 'River Quality Improves to Swimmable Standard', 'Decades of cleanup and policy changes achieve historic water quality targets.', 'Positive News', 'https://example.com/18', null, 'Denmark', 'environment', '2025-02-06T09:00:00.000Z'),
  story('19', 'Artist Donates Murals to Hospital Wings', 'Colorful murals now greet patients and staff in five pediatric units.', 'Good News Network', 'https://example.com/19', 'https://picsum.photos/400/200?r=19', 'Canada', 'culture', '2025-02-05T13:00:00.000Z'),
  story('20', 'Mentorship Program Pairs Seniors and Teens', 'Weekly calls reduce loneliness and build cross-generation friendships.', 'Positive News', 'https://example.com/20', null, null, 'community', '2025-02-05T10:00:00.000Z'),
  story('21', 'Farmers Market Accepts Food Stamps at Double Value', 'Matching program helps low-income families afford fresh produce.', 'Good News Network', 'https://example.com/21', null, 'US', 'health', '2025-02-04T12:00:00.000Z'),
  story('22', 'Electric Bus Fleet Launches in Major City', 'Zero-emission buses will serve 15 routes by end of year.', 'Positive News', 'https://example.com/22', null, 'France', 'transport', '2025-02-04T06:00:00.000Z'),
  story('23', 'Veteran Opens Mental Health Hotline for Peers', '24/7 line is staffed by trained veterans and counselors.', 'Good News Network', 'https://example.com/23', null, 'US', 'health', '2025-02-03T18:00:00.000Z'),
  story('24', 'School Wins Grant for Green Roof and Solar', 'Students will help maintain the garden and monitor energy savings.', 'Positive News', 'https://example.com/24', 'https://picsum.photos/400/200?r=24', 'Ireland', 'education', '2025-02-03T11:00:00.000Z'),
  story('25', 'Local Brewery Turns Surplus Bread Into Beer', 'Partnership with bakeries cuts waste and donates proceeds to food banks.', 'Good News Network', 'https://example.com/25', null, 'Belgium', 'environment', '2025-02-02T14:00:00.000Z'),
  story('26', 'Housing First Project Houses 100 in First Year', 'Permanent supportive housing and services show strong retention rates.', 'Positive News', 'https://example.com/26', null, 'Finland', 'community', '2025-02-02T08:00:00.000Z'),
  story('27', 'Coral Reef Section Shows Signs of Recovery', 'Protected area sees return of key species after fishing ban.', 'Good News Network', 'https://example.com/27', null, 'Philippines', 'environment', '2025-02-01T16:00:00.000Z'),
  story('28', 'Free Legal Clinic Serves 1,000th Client', 'Volunteer lawyers help with housing, immigration, and benefits.', 'Positive News', 'https://example.com/28', null, 'US', 'community', '2025-02-01T09:00:00.000Z'),
  story('29', 'Kids Run Weekly Food Drive at School', 'Student-led effort has collected over 3,000 items for the local pantry.', 'Good News Network', 'https://example.com/29', 'https://picsum.photos/400/200?r=29', null, 'education', '2025-01-31T12:00:00.000Z'),
  story('30', 'Wind Farm Powers 50,000 Homes in First Year', 'Offshore project exceeds generation forecasts and creates local jobs.', 'Positive News', 'https://example.com/30', null, 'Portugal', 'environment', '2025-01-31T07:00:00.000Z'),
];

module.exports = { SAMPLE_STORIES };
