import { render } from "test-utils";
import React from "react";
import Avatar from "..";

describe("Happy Paths", () => {
  it("should render properly", () => {
    const { toJSON } = render(<Avatar title="grocery" color="#fff" />);
    expect(toJSON()).toMatchSnapshot();
  });
});
