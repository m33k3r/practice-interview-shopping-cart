class LinesController < ApplicationController
  def index
    render json: Line.order(:id)
  end

  def adjust
    line = Line.find(params[:id])
    line.update!(quantity: params[:quantity])
    render json: line
  end

end
