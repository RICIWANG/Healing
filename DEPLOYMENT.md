# 心屿·随机疗愈亭 - 部署指南

## 项目概述

- **前端**: 纯 HTML/CSS/JavaScript (Vite 构建)
- **后端**: Node.js + Express
- **数据库**: Aliyun RDS MySQL
- **认证**: JWT + Email/Password
- **部署平台**: Aliyun SAE (Serverless Application Engine)

## 功能区分

### 匿名用户
- ✅ 使用 6 个心情按钮
- ❌ 不能使用 AI 生成功能
- ❌ 不能保存疗愈内容

### 注册用户
- ✅ 使用 6 个心情按钮
- ✅ 使用 AI 考据生成
- ✅ 使用 AI 灵感创作
- ✅ 保存疗愈内容到本地文件

## SAE 与 RDS 兼容性

✅ **是的，SAE 完全支持 RDS！**

SAE 和 RDS 是阿里云的不同产品：
- **SAE**: 无服务器应用引擎 (运行代码)
- **RDS**: 关系型数据库服务 (存储数据)

两者可以完美配合使用，SAE 可以通过内网连接到同区域的 RDS，速度快且免费。

---

## 部署步骤 (SAE 方式)

### 1. 准备 Aliyun RDS MySQL

1. 登录阿里云控制台
2. 进入 **RDS** → **创建实例**
3. 选择配置:
   - **版本**: MySQL 5.7 或 8.0
   - **规格**: 免费版 (1核2GB，约20GB存储)
   - **系列**: 基础版
   - **可用区**: 选择与 SAE 相同的区域 (如华东1-杭州)
4. 设置:
   - **实例名称**: healing-pavilion-db
   - **数据库账号**: admin (自定义)
   - **数据库密码**: (设置强密码)
5. **安全组配置**:
   - 添加 SAE 的 IP 段 (通常是内网访问，无需公网白名单)
6. 创建数据库 `healing_pavilion`

**免费版成本**: 约 ¥0/月 (首年免费，之后约 ¥50/月)

---

### 2. 配置环境变量

创建 `.env` 文件:
```bash
PORT=3000
DB_HOST=healing-pavilion-db.mysql.rds.aliyuncs.com
DB_PORT=3306
DB_USER=admin
DB_PASSWORD=your_strong_password_here
DB_NAME=healing_pavilion
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=production
```

---

### 3. 安装依赖

```bash
npm install
```

---

### 4. 构建前端

```bash
npm run build
```

这会生成 `dist/` 文件夹，包含优化后的前端文件。

---

### 5. 准备 SAE 配置文件

创建 `sae.yaml` 文件:

```yaml
version: '1.0'
name: healing-pavilion
description: 心屿·随机疗愈亭
stack: nodejs16 # 或 nodejs18

# 环境变量
env:
  PORT: '3000'
  NODE_ENV: 'production'
  DB_HOST: 'your-rds-instance.mysql.rds.aliyuncs.com'
  DB_PORT: '3306'
  DB_USER: 'admin'
  DB_PASSWORD: 'your_strong_password_here'
  DB_NAME: 'healing_pavilion'
  JWT_SECRET: 'your-super-secret-jwt-key'

# 健康检查
healthCheck:
  httpGet:
    path: /api/health
    port: 3000
  initialDelaySeconds: 30
  periodSeconds: 10

# 资源配置
resource:
  cpu: 1
  memory: 2048  # 2GB

# 副本数
replicas: 1
```

---

### 6. 上传代码到代码仓库

```bash
# 如果还没有 Git 仓库
git init
git add .
git commit -m "Initial commit"

# 推送到 GitHub/GitLab
git remote add origin https://github.com/your-username/healing-pavilion.git
git push -u origin main
```

---

### 7. 部署到 SAE

#### 方式 A: 通过阿里云控制台 (推荐新手)

1. 登录阿里云控制台
2. 进入 **SAE** → **应用管理**
3. 点击 **创建应用**
4. **应用信息**:
   - 应用名称: healing-pavilion
   - 命名空间: default (或创建新的)
   - 应用描述: 心屿·随机疗愈亭
5. **部署方式**: 选择 **从代码仓库部署**
6. **代码仓库配置**:
   - 选择 GitHub/GitLab/Codeup
   - 授权你的代码仓库
   - 选择仓库和分支 (main/master)
7. **运行环境**:
   - 技术栈: Node.js 16 或 18
   - 构建命令: `npm install && npm run build`
   - 启动命令: `node server.js`
8. **环境变量**: 配置数据库和 JWT 密钥
9. **健康检查**:
   - 检查路径: `/api/health`
   - 端口: `3000`
10. **资源配置**:
    - CPU: 1 核
    - 内存: 2GB (或 1GB 测试)
    - 副本数: 1
11. **容量设置**:
    - 最小实例数: 1
    - 最大实例数: 3 (自动扩容)
12. 点击 **创建应用**，等待部署完成

#### 方式 B: 通过命令行 (推荐开发者)

1. 安装阿里云 CLI:
```bash
# macOS
brew install aliyun-cli

# Linux
wget https://aliyuncli.alicdn.com/aliyun-cli-linux-latest-amd64.tgz
tar xzvf aliyun-cli-linux-latest-amd64.tgz
sudo mv aliyun /usr/local/bin/

# Windows
# 下载并安装 from https://aliyuncli.alicdn.com/aliyun-cli-setup.exe
```

2. 配置 AccessKey:
```bash
aliyun configure
# 输入 Access Key ID 和 Secret
```

3. 部署到 SAE:
```bash
aliyun sae DeployApplication \
  --region cn-hangzhou \
  --ApplicationId your-app-id \
  --ImageUrl registry.cn-hangzhou.aliyuncs.com/your-namespace/healing-pavilion:latest
```

---

### 8. 配置域名 (可选)

1. 进入 SAE 应用详情
2. 点击 **路由配置**
3. **访问方式**: 选择 **域名绑定**
4. 添加自定义域名:
   - 输入域名: `your-domain.com`
   - 选择协议: HTTPS
   - 上传 SSL 证书 (或使用阿里云免费证书)
5. 保存配置

---

### 9. 配置 CORS (跨域)

确保 `server.js` 中的 CORS 配置允许你的域名:

```javascript
// 在 server.js 中修改
app.use(cors({
    origin: ['https://your-domain.com', 'http://localhost:5176'],
    credentials: true
}));
```

---

## 成本估算

### SAE (Serverless)
- **免费额度**: 每月 1.5百万 vCPU·秒 + 3GB·秒
- **典型用量**: 1核2GB，每日100访问 ≈ ¥30-50/月
- **低流量时**: 可能在免费额度内

### RDS MySQL
- **首年免费**: 约 ¥0/月 (基础版)
- **后续**: 约 ¥50-100/月

### 域名
- 约 ¥50-100/年

### SSL 证书
- 免费 (阿里云免费 SSL)

**总计**:
- 首年: 约 ¥50-100 (域名) + ¥0 (RDS免费) = ¥50-100
- 后续: 约 ¥50-100 (域名) + ¥50-100 (RDS) + ¥30-50 (SAE) = ¥130-250/年

---

## API 端点

### 认证
- `POST /api/auth/register` - 注册新用户
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/verify` - 验证 Token
- `GET /api/health` - 健康检查

### 请求格式

#### 注册
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 登录
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 响应示例
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

---

## 安全建议

1. **JWT Secret**: 使用强随机字符串，不要提交到 Git
2. **数据库密码**: 使用强密码，定期更换
3. **HTTPS**: 生产环境必须使用 HTTPS
4. **CORS**: 只允许可信域名访问
5. **速率限制**: 已配置，防止暴力破解
6. **密码加密**: 使用 bcrypt，盐值轮数 10
7. **RDS 白名单**: 只允许 SAE 内网访问

---

## 常见问题

### Q: SAE 能连接免费 RDS 吗？
A: **是的！** SAE 和 RDS 可以通过内网连接，速度快且免费。

### Q: SAE 和 ECS 哪个更适合？
A:
- **SAE**: 适合小型应用、无需管理服务器、自动扩容、按需付费
- **ECS**: 适合需要完整控制、高流量、复杂配置的应用

### Q: 如何查看 SAE 应用日志？
A: 进入 SAE 应用详情 → 日志管理 → 日志查询

### Q: 如何调试 SAE 应用？
A:
1. 查看实时日志
2. 使用阿里云函数计算进行本地测试
3. 使用 `npm run dev` 本地测试后再部署

### Q: RDS 连接失败？
A:
1. 检查 RDS 白名单设置
2. 确认 SAE 和 RDS 在同一区域
3. 检查数据库用户名密码是否正确
4. 查看数据库连接池是否正常

### Q: SAE 应用无法启动？
A:
1. 查看应用日志排查错误
2. 检查 `package.json` 中的启动命令
3. 确认依赖都已正确安装
4. 检查端口配置 (默认 3000)

---

## 监控和维护

### SAE 监控
- 进入应用详情 → 监控
- 查看 CPU、内存、请求量等指标
- 设置告警规则

### RDS 监控
- 进入 RDS 实例 → 监控
- 查看连接数、QPS、慢查询等

### 自动备份
- RDS 自动备份: 每天一次，保留 7 天
- 可在 RDS 控制台配置备份策略

---

## 更新应用

1. 更新代码后提交到 Git
2. 进入 SAE 应用详情
3. 点击 **重新部署** 或 **持续部署**
4. 等待部署完成

---

## 故障排查

### 应用无法访问
1. 检查健康检查状态
2. 查看应用日志
3. 确认端口配置正确
4. 检查防火墙和安全组

### 数据库连接失败
1. 检查 RDS 白名单
2. 确认数据库凭据
3. 查看数据库状态
4. 测试网络连通性

### 性能问题
1. 查看 SAE 监控指标
2. 调整资源配置 (CPU/内存)
3. 优化数据库查询
4. 启用 CDN 加速