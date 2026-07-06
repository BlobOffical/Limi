import { Sequelize, DataTypes, Model } from 'sequelize';

const sequelize = new Sequelize(
  process.env.DB_NAME || 'limi_dev',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  }
);

// Guardian/Parent User Model
export class User extends Model {
  public id!: string;
  public email!: string;
  public passwordHash!: string;
  public name!: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

User.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE
}, {
  sequelize,
  tableName: 'users'
});

// Child Profile Model
export class Child extends Model {
  public id!: string;
  public userId!: string;
  public name!: string;
  public dateOfBirth!: Date;
  public createdAt!: Date;
}

Child.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dateOfBirth: {
    type: DataTypes.DATE,
    allowNull: true
  },
  createdAt: DataTypes.DATE
}, {
  sequelize,
  tableName: 'children'
});

// Device Model
export class Device extends Model {
  public id!: string;
  public childId!: string;
  public deviceName!: string;
  public deviceType!: string; // 'windows', 'macos', 'linux'
  public deviceId!: string;
  public lastSeen!: Date;
  public isActive!: boolean;
}

Device.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  childId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'children', key: 'id' }
  },
  deviceName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  deviceType: {
    type: DataTypes.ENUM('windows', 'macos', 'linux'),
    allowNull: false
  },
  deviceId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  lastSeen: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  sequelize,
  tableName: 'devices'
});

// Block Rules Model
export class BlockRule extends Model {
  public id!: string;
  public deviceId!: string;
  public ruleType!: string; // 'website', 'app'
  public target!: string; // domain, URL, or app name
  public blockReason!: string;
  public startTime!: string; // HH:mm format
  public endTime!: string; // HH:mm format
  public daysOfWeek!: string; // comma-separated: 0-6
  public dailyLimitMinutes!: number; // 0 = unlimited
}

BlockRule.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  deviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'devices', key: 'id' }
  },
  ruleType: {
    type: DataTypes.ENUM('website', 'app'),
    allowNull: false
  },
  target: {
    type: DataTypes.STRING,
    allowNull: false
  },
  blockReason: {
    type: DataTypes.STRING,
    allowNull: true
  },
  startTime: {
    type: DataTypes.STRING,
    allowNull: true // null = always active
  },
  endTime: {
    type: DataTypes.STRING,
    allowNull: true
  },
  daysOfWeek: {
    type: DataTypes.STRING,
    allowNull: true // null = all days
  },
  dailyLimitMinutes: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  sequelize,
  tableName: 'block_rules'
});

// Uninstall Request Model
export class UninstallRequest extends Model {
  public id!: string;
  public deviceId!: string;
  public authorizationCode!: string;
  public isAuthorized!: boolean;
  public createdAt!: Date;
  public expiresAt!: Date;
  public authorizedAt!: Date | null;
}

UninstallRequest.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  deviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'devices', key: 'id' }
  },
  authorizationCode: {
    type: DataTypes.STRING(7),
    allowNull: false,
    unique: true
  },
  isAuthorized: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  createdAt: DataTypes.DATE,
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false
  },
  authorizedAt: DataTypes.DATE
}, {
  sequelize,
  tableName: 'uninstall_requests'
});

// Activity Log Model
export class ActivityLog extends Model {
  public id!: string;
  public deviceId!: string;
  public activityType!: string; // 'app_launch', 'website_visit', 'blocked'
  public details!: string;
  public timestamp!: Date;
}

ActivityLog.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  deviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'devices', key: 'id' }
  },
  activityType: {
    type: DataTypes.STRING,
    allowNull: false
  },
  details: {
    type: DataTypes.JSON,
    allowNull: true
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  tableName: 'activity_logs'
});

// Define associations
User.hasMany(Child, { foreignKey: 'userId', as: 'children' });
Child.belongsTo(User, { foreignKey: 'userId' });

Child.hasMany(Device, { foreignKey: 'childId', as: 'devices' });
Device.belongsTo(Child, { foreignKey: 'childId' });

Device.hasMany(BlockRule, { foreignKey: 'deviceId', as: 'blockRules' });
BlockRule.belongsTo(Device, { foreignKey: 'deviceId' });

Device.hasMany(UninstallRequest, { foreignKey: 'deviceId', as: 'uninstallRequests' });
UninstallRequest.belongsTo(Device, { foreignKey: 'deviceId' });

Device.hasMany(ActivityLog, { foreignKey: 'deviceId', as: 'activityLogs' });
ActivityLog.belongsTo(Device, { foreignKey: 'deviceId' });

export default sequelize;
