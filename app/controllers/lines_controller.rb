class LinesController < ApplicationController
  def index
    render json: JSON.parse(Rails.root.join("db/sample.json").read)
  end
end
