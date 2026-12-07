
export interface IUser {
    _id?: string;
    email: string;
    name: string;
    phone?: number;
    role: 'admin' | 'user' | 'demo';
    activateUser? : boolean;
    createdAt: Date;
    updatedAt: Date;
}