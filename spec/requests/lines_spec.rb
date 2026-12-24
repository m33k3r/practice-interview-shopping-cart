require_relative "../rails_helper"

RSpec.describe "Your cart", type: :request do
  let!(:record) { Line.create!(product: "Canvas tote", price_cents: 2400, quantity: 1) }


  it "lists the saved line" do
    get "/api/lines"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "changes quantity without changing price" do
    patch "/api/lines/#{record.id}/adjust", params: { quantity: 3 }, as: :json
    expect(record.reload.quantity).to eq(3)
    expect(record.price_cents).to eq(2400)
  end
end
