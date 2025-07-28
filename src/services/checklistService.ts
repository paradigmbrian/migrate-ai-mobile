import { Checklist, ChecklistItem, UserProfile } from '../types';

// Mock checklist templates based on country pairs and moving reasons
const checklistTemplates = {
  'US-CA': {
    work: [
      {
        title: 'Obtain Work Permit',
        description: 'Apply for appropriate work permit (LMIA, NAFTA, etc.)',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 30,
        requiredDocuments: [
          'Passport',
          'Job offer letter',
          'Educational credentials',
        ],
      },
      {
        title: 'Apply for Social Insurance Number',
        description: 'Get your SIN for employment and tax purposes',
        category: 'setup' as const,
        priority: 'high' as const,
        estimatedTime: 7,
        requiredDocuments: ['Work permit', 'Passport', 'Proof of address'],
      },
    ],
    family: [
      {
        title: 'Apply for Family Sponsorship',
        description: 'Submit family sponsorship application if applicable',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 45,
        requiredDocuments: [
          'Marriage certificate',
          'Birth certificates',
          'Financial documents',
        ],
      },
    ],
    education: [
      {
        title: 'Apply for Study Permit',
        description: 'Obtain study permit for educational institutions',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 30,
        requiredDocuments: [
          'Letter of acceptance',
          'Proof of funds',
          'Passport',
        ],
      },
    ],
  },
  'IN-CA': {
    work: [
      {
        title: 'Apply for Express Entry',
        description: 'Create Express Entry profile and submit application',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 60,
        requiredDocuments: [
          'IELTS scores',
          'Educational assessment',
          'Work experience letters',
        ],
      },
      {
        title: 'Medical Examination',
        description: 'Complete required medical examination',
        category: 'healthcare' as const,
        priority: 'high' as const,
        estimatedTime: 14,
        requiredDocuments: ['Medical request letter', 'Passport photos'],
      },
    ],
    family: [
      {
        title: 'Family Class Sponsorship',
        description: 'Apply for family class sponsorship',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 90,
        requiredDocuments: [
          'Sponsorship agreement',
          'Financial documents',
          'Relationship proof',
        ],
      },
    ],
  },
  'UK-CA': {
    work: [
      {
        title: 'Apply for IEC Work Permit',
        description: 'Apply for International Experience Canada work permit',
        category: 'legal' as const,
        priority: 'critical' as const,
        estimatedTime: 21,
        requiredDocuments: ['Passport', 'Proof of funds', 'Medical insurance'],
      },
    ],
  },
};

// Common checklist items for all moves
const commonItems: Omit<ChecklistItem, 'id'>[] = [
  {
    title: 'Valid Passport',
    description: 'Ensure passport is valid for at least 6 months beyond stay',
    category: 'pre-departure',
    priority: 'critical',
    estimatedTime: 0,
    requiredDocuments: ['Current passport'],
    isCompleted: false,
  },
  {
    title: 'Research Housing Options',
    description: 'Research and secure housing in destination country',
    category: 'housing',
    priority: 'high',
    estimatedTime: 14,
    requiredDocuments: ['Budget plan', 'Housing preferences'],
    isCompleted: false,
  },
  {
    title: 'Arrange Health Insurance',
    description: 'Obtain appropriate health insurance coverage',
    category: 'healthcare',
    priority: 'high',
    estimatedTime: 7,
    requiredDocuments: ['Insurance application', 'Medical history'],
    isCompleted: false,
  },
  {
    title: 'Open Bank Account',
    description: 'Open a local bank account in destination country',
    category: 'setup',
    priority: 'medium',
    estimatedTime: 3,
    requiredDocuments: ['ID documents', 'Proof of address', 'Initial deposit'],
    isCompleted: false,
  },
  {
    title: 'Register for Local Services',
    description:
      'Register for essential local services (utilities, internet, etc.)',
    category: 'setup',
    priority: 'medium',
    estimatedTime: 5,
    requiredDocuments: ['Proof of address', 'ID documents'],
    isCompleted: false,
  },
  {
    title: 'Learn Local Transportation',
    description: 'Familiarize yourself with local transportation options',
    category: 'transportation',
    priority: 'low',
    estimatedTime: 2,
    requiredDocuments: [],
    isCompleted: false,
  },
];

export class ChecklistService {
  static generateChecklist(user: UserProfile): Checklist {
    const originCode = user.originCountry.code;
    const destCode = user.destinationCountry.code;
    const reason = user.reasonForMoving;

    // Get country pair specific items
    const countryPair = `${originCode}-${destCode}`;
    const templateItems =
      (checklistTemplates as any)[countryPair]?.[reason] || [];

    // Combine template items with common items
    const allItems: ChecklistItem[] = [
      ...templateItems.map((item: any, index: number) => ({
        ...item,
        id: `template_${index}`,
        isCompleted: false,
      })),
      ...commonItems.map((item, index) => ({
        ...item,
        id: `common_${index}`,
        isCompleted: false,
      })),
    ];

    // Calculate estimated completion time
    const estimatedCompletionTime = allItems.reduce(
      (sum, item) => sum + item.estimatedTime,
      0
    );

    const checklist: Checklist = {
      id: `checklist_${Date.now()}`,
      userId: user.id,
      originCountry: user.originCountry,
      destinationCountry: user.destinationCountry,
      items: allItems,
      progress: 0,
      totalItems: allItems.length,
      completedItems: 0,
      estimatedCompletionTime,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return checklist;
  }

  static async createChecklist(user: UserProfile): Promise<Checklist> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return this.generateChecklist(user);
  }

  static async getUserChecklists(_userId: string): Promise<Checklist[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return empty array for now - in real app this would fetch from API
    return [];
  }

  static async updateChecklistItem(
    checklistId: string,
    itemId: string,
    updates: Partial<ChecklistItem>
  ): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // In real app, this would update the backend
    console.log('Updating checklist item:', { checklistId, itemId, updates });
  }

  static async deleteChecklist(checklistId: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In real app, this would delete from backend
    console.log('Deleting checklist:', checklistId);
  }
}
