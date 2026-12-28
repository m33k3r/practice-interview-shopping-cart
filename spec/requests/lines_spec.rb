require_relative "../rails_helper"

RSpec.describe "Public list", type: :request do
  it "returns the fields consumed by the client" do
    get "/api/lines"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body).not_to be_empty
    expect(response.parsed_body).to all(include(*%w[id product price_cents quantity]))
  end
end
