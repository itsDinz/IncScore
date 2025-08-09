export declare class Report {
    id: string;
    reporterUserId: string;
    targetType: 'user' | 'review' | 'booking';
    targetId: string;
    reason: string;
    status: 'open' | 'closed';
    createdAt: Date;
}
