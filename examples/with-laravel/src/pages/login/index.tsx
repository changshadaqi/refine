import React, { useEffect } from "react";
import { useLink, useLogin } from "@refinedev/core";
import { Button, Card, Checkbox, Form, Input, Typography } from "antd";

const EMAIL_KEY = "login-email";

type LoginValues = {
  email: string;
  password: string;
  remember: boolean;
};

type LoginPageProps = {
  title?: React.ReactNode;
};

const LoginPage: React.FC<LoginPageProps> = ({ title = "登录管理后台" }) => {
  const [form] = Form.useForm<LoginValues>();
  const Link = useLink();
  const { mutate: login, isPending } = useLogin<LoginValues>();

  const savedEmail = localStorage.getItem(EMAIL_KEY);

  useEffect(() => {
    localStorage.removeItem("login-password");
  }, []);

  const initialValues: LoginValues = {
    email: savedEmail ?? import.meta.env.VITE_DEMO_EMAIL ?? "",
    password: "",
    remember: Boolean(savedEmail ?? import.meta.env.VITE_DEMO_EMAIL),
  };

  const onFinish = (values: LoginValues) => {
    login(values, {
      onSuccess: (result) => {
        if (!result.success) {
          return;
        }

        if (values.remember) {
          localStorage.setItem(EMAIL_KEY, values.email);
        } else {
          localStorage.removeItem(EMAIL_KEY);
        }
      },
    });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        paddingTop: 48,
      }}
    >
      <Card style={{ width: 420 }}>
        <Typography.Title level={3} style={{ textAlign: "center" }}>
          {title}
        </Typography.Title>

        <Form
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: "请输入邮箱" },
              { type: "email", message: "邮箱格式不正确" },
            ]}
          >
            <Input
              size="large"
              autoComplete="username"
              placeholder="邮箱"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              size="large"
              autoComplete="current-password"
              placeholder="●●●●●●●●"
              visibilityToggle
            />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox style={{ fontSize: 12 }}>记住邮箱</Checkbox>
            </Form.Item>
            <Link to="/forgot-password" style={{ fontSize: 12 }}>
              忘记密码?
            </Link>
          </div>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" block loading={isPending}>
              登录
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", fontSize: 12 }}>
          还没有账号？<Link to="/register">注册</Link>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
