import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type UserDocument = User & Document;

export enum UserRole {
  ATTENDEE = 'attendee',
  ORGANIZER = 'organizer',
  GATE_STAFF = 'gate_staff',
  ADMIN = 'admin',
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  })
  email: string;

  @Prop({
    required: true,
    minlength: 8,
    select: false,
  })
  passwordHash: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ type: String, enum: UserRole, default: UserRole.ATTENDEE })
  role: UserRole;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: false })
  isVerified: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
