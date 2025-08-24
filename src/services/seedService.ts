import { leadService, type CreateLeadData, type LeadSource, type LeadStatus } from './leadService';

const sources: LeadSource[] = ['website', 'facebook_ads', 'google_ads', 'referral', 'events', 'other'];
const statuses: LeadStatus[] = ['new', 'contacted', 'qualified', 'lost', 'won'];

const sampleLeads: Omit<CreateLeadData, 'user_id'>[] = [
  {
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@techcorp.com',
    phone: '+1-555-0123',
    company: 'TechCorp Solutions',
    city: 'San Francisco',
    state: 'CA',
    source: 'website',
    status: 'new',
    score: 85,
    lead_value: 15000,
    is_qualified: true,
  },
  {
    first_name: 'Sarah',
    last_name: 'Johnson',
    email: 'sarah.j@innovatetech.com',
    phone: '+1-555-0124',
    company: 'InnovateTech',
    city: 'Austin',
    state: 'TX',
    source: 'google_ads',
    status: 'contacted',
    score: 92,
    lead_value: 25000,
    is_qualified: true,
  },
  {
    first_name: 'Michael',
    last_name: 'Brown',
    email: 'mike.brown@startupx.co',
    phone: '+1-555-0125',
    company: 'StartupX',
    city: 'New York',
    state: 'NY',
    source: 'referral',
    status: 'qualified',
    score: 78,
    lead_value: 12000,
    is_qualified: true,
  },
  {
    first_name: 'Emily',
    last_name: 'Davis',
    email: 'emily.davis@digitalwave.net',
    phone: '+1-555-0126',
    company: 'Digital Wave',
    city: 'Seattle',
    state: 'WA',
    source: 'facebook_ads',
    status: 'won',
    score: 95,
    lead_value: 35000,
    is_qualified: true,
  },
  {
    first_name: 'Robert',
    last_name: 'Wilson',
    email: 'rob.wilson@cloudsynergy.com',
    phone: '+1-555-0127',
    company: 'Cloud Synergy',
    city: 'Denver',
    state: 'CO',
    source: 'events',
    status: 'contacted',
    score: 67,
    lead_value: 8000,
    is_qualified: false,
  },
  {
    first_name: 'Lisa',
    last_name: 'Garcia',
    email: 'lisa.garcia@futuretech.io',
    phone: '+1-555-0128',
    company: 'Future Tech',
    city: 'Los Angeles',
    state: 'CA',
    source: 'website',
    status: 'new',
    score: 73,
    lead_value: 18000,
    is_qualified: true,
  },
  {
    first_name: 'David',
    last_name: 'Martinez',
    email: 'david.m@nexusdata.com',
    phone: '+1-555-0129',
    company: 'Nexus Data',
    city: 'Chicago',
    state: 'IL',
    source: 'google_ads',
    status: 'lost',
    score: 45,
    lead_value: 5000,
    is_qualified: false,
  },
  {
    first_name: 'Jennifer',
    last_name: 'Taylor',
    email: 'jen.taylor@smartsolutions.biz',
    phone: '+1-555-0130',
    company: 'Smart Solutions',
    city: 'Miami',
    state: 'FL',
    source: 'referral',
    status: 'qualified',
    score: 88,
    lead_value: 22000,
    is_qualified: true,
  },
  {
    first_name: 'Christopher',
    last_name: 'Anderson',
    email: 'chris.anderson@datastream.org',
    phone: '+1-555-0131',
    company: 'DataStream',
    city: 'Boston',
    state: 'MA',
    source: 'events',
    status: 'contacted',
    score: 59,
    lead_value: 9500,
    is_qualified: false,
  },
  {
    first_name: 'Amanda',
    last_name: 'Thompson',
    email: 'amanda.t@techbridge.net',
    phone: '+1-555-0132',
    company: 'TechBridge',
    city: 'Portland',
    state: 'OR',
    source: 'facebook_ads',
    status: 'new',
    score: 82,
    lead_value: 16500,
    is_qualified: true,
  },
];

// Generate additional random leads
function generateRandomLead(index: number): CreateLeadData {
  const firstNames = ['Alex', 'Brian', 'Catherine', 'Daniel', 'Emma', 'Frank', 'Grace', 'Henry', 'Isabella', 'Jack', 'Kate', 'Liam', 'Mia', 'Nathan', 'Olivia', 'Peter', 'Quinn', 'Rachel', 'Sam', 'Tina'];
  const lastNames = ['Adams', 'Baker', 'Clark', 'Davis', 'Evans', 'Ford', 'Green', 'Hall', 'Jackson', 'King', 'Lewis', 'Moore', 'Nelson', 'Parker', 'Roberts', 'Scott', 'Turner', 'Walker', 'Young', 'Zhang'];
  const companies = ['TechFlow', 'DataCorp', 'CloudNet', 'InnoSys', 'ByteWorks', 'CyberEdge', 'NetLogic', 'InfoTech', 'DigitalHub', 'CodeCraft'];
  const cities = ['Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Indianapolis', 'Jacksonville', 'Columbus', 'Charlotte'];
  const states = ['AZ', 'PA', 'TX', 'CA', 'TX', 'CA', 'IN', 'FL', 'OH', 'NC'];

  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  const company = companies[index % companies.length];
  const cityIndex = index % cities.length;
  
  return {
    first_name: firstName,
    last_name: lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@${company.toLowerCase()}.com`,
    phone: `+1-555-${String(1000 + index).padStart(4, '0')}`,
    company: `${company} Inc.`,
    city: cities[cityIndex],
    state: states[cityIndex],
    source: sources[index % sources.length],
    status: statuses[index % statuses.length],
    score: Math.floor(Math.random() * 100),
    lead_value: Math.floor(Math.random() * 50000) + 5000,
    is_qualified: Math.random() > 0.4, // 60% qualified
  };
}

export const seedService = {
  async createSampleLeads(count: number = 120): Promise<void> {
    const leadsToCreate = [...sampleLeads];
    
    // Add randomly generated leads to reach the desired count
    for (let i = sampleLeads.length; i < count; i++) {
      leadsToCreate.push(generateRandomLead(i));
    }
    
    // Create leads in batches to avoid overwhelming the system
    const batchSize = 10;
    for (let i = 0; i < leadsToCreate.length; i += batchSize) {
      const batch = leadsToCreate.slice(i, i + batchSize);
      const promises = batch.map(lead => leadService.createLead(lead));
      
      try {
        await Promise.all(promises);
      } catch (error) {
        console.error(`Error creating batch ${i / batchSize + 1}:`, error);
        // Continue with next batch even if one fails
      }
      
      // Small delay between batches to prevent rate limiting
      if (i + batchSize < leadsToCreate.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
  }
};