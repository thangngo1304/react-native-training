import { render, screen, fireEvent } from "test-utils";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { LoginForm } from "..";
import { ERROR_MESSAGES, SCREENS } from "@/constants";

jest.mock("@react-navigation/native", () => ({
  useNavigation: jest.fn(() => ({ navigate: jest.fn() })),
}));

jest.mock("react-hook-form", () => ({
  useForm: () => ({
    control: {},
    handleSubmit: jest.fn(),
    clearErrors: jest.fn(),
  }),
  useController: jest.fn(({ name }) => ({
    field: {
      onChange: jest.fn(),
      onBlur: jest.fn(),
      value: "",
    },
    fieldState: {
      error: undefined,
    },
  })),
}));

describe("LoginForm Component", () => {
  const mockOnSubmit = jest.fn();
  const mockNavigate = useNavigation().navigate;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Should render properly", () => {
    const { toJSON } = render(
      <LoginForm error={null} isLoading={false} onSubmit={mockOnSubmit} />,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  test("renders login form elements correctly", () => {
    render(
      <LoginForm error={null} isLoading={false} onSubmit={mockOnSubmit} />,
    );

    expect(screen.getByText("Welcome to tradly")).toBeTruthy();
    expect(screen.getByText("Login to your account")).toBeTruthy();
    expect(screen.getByPlaceholderText("Email/Mobile Number")).toBeTruthy();
    expect(screen.getByPlaceholderText("Password")).toBeTruthy();
    expect(screen.getByRole("button", { name: /login/i })).toBeTruthy();
    expect(screen.getByText("Forgot your password?")).toBeTruthy();
    expect(screen.getByText("Don’t have an account?")).toBeTruthy();
    expect(screen.getByText("Sign up")).toBeTruthy();
  });

  it("calls onSubmit with correct data when login button is clicked", () => {
    render(
      <LoginForm error={null} isLoading={false} onSubmit={mockOnSubmit} />,
    );

    fireEvent.changeText(
      screen.getByPlaceholderText("Email/Mobile Number"),
      "test@example.com",
    );
    fireEvent.changeText(
      screen.getByPlaceholderText("Password"),
      "password123",
    );
    fireEvent.press(screen.getByRole("button", { name: /login/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });

  it("displays error message when error prop is provided", () => {
    render(
      <LoginForm
        error="Invalid credentials"
        isLoading={false}
        onSubmit={mockOnSubmit}
      />,
    );
    expect(screen.getByText(ERROR_MESSAGES.AUTH_INCORRECT)).toBeTruthy();
  });

  it("disables login button when isLoading is true", () => {
    render(<LoginForm error={null} isLoading={true} onSubmit={mockOnSubmit} />);
    expect(screen.getByRole("button", { name: /login/i })).toBeDisabled();
  });
});
